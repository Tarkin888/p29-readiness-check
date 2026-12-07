import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { z } from 'npm:zod@3.25.76';
import { getLeadDeliveryActions } from './leadRules.ts';

const EMAIL_ADDRESSES = {
  from: 'Provision 29 Assessment <onboarding@resend.dev>',
  to: 'zrezvi@gmail.com',
} as const;
const PARTNER_VENDOR = 'Protecht Group';
const LEAD_SOURCE = 'Provision 29 Readiness Assessment - Protecht';

const optionalText = (max: number) => z.string().trim().max(max).nullable().optional();
const domainScore = z.number().int().min(0).max(20);

const LeadSchema = z.object({
  assessment_id: z.string().uuid(),
  is_update: z.boolean().optional().default(false),
  company_name: z.string().trim().min(3).max(200),
  industry: z.string().trim().min(1).max(100),
  company_size: z.string().trim().min(1).max(50),
  financial_year_end: z.enum([
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December', 'Not sure',
  ]),
  current_grc_maturity: z.string().trim().min(1).max(100),
  job_title: optionalText(150),
  email: z.string().trim().email().max(254),
  phone: optionalText(50),
  contact_consent: z.boolean(),
  total_score: z.number().int().min(0).max(100),
  percentage: z.number().int().min(0).max(100),
  maturity_level: z.enum(['Initial', 'Developing', 'Defined', 'Managed', 'Optimised']),
  risk_governance_score: domainScore,
  material_controls_score: domainScore,
  monitoring_testing_score: domainScore,
  board_oversight_score: domainScore,
  audit_committee_score: domainScore,
  completed_at: z.string().datetime(),
}).strict().refine(
  (lead) => lead.total_score === lead.percentage,
  { message: 'Percentage must match the total score' },
).refine(
  (lead) => lead.total_score === lead.risk_governance_score + lead.material_controls_score
    + lead.monitoring_testing_score + lead.board_oversight_score + lead.audit_committee_score,
  { message: 'Total score must match the five domain scores' },
);

const jsonResponse = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });

const escapeHtml = (value: unknown) => String(value ?? '')
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#039;');

const fieldLabel = (field: string) => field
  .split('_')
  .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
  .join(' ');

const leadEmailTable = (lead: Record<string, unknown>) => `
  <table style="border-collapse:collapse;width:100%;font-family:Arial,sans-serif;font-size:14px">
    <tbody>
      ${Object.entries(lead).map(([field, value]) => `
        <tr>
          <th style="border:1px solid #d8dee9;padding:8px;text-align:left;vertical-align:top;background:#f5f7fa">${escapeHtml(fieldLabel(field))}</th>
          <td style="border:1px solid #d8dee9;padding:8px;text-align:left;vertical-align:top">${escapeHtml(value)}</td>
        </tr>`).join('')}
    </tbody>
  </table>`;

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return jsonResponse({ success: false, error: 'Method not allowed' }, 405);

  try {
    const parsed = LeadSchema.safeParse(await req.json());
    if (!parsed.success) {
      return jsonResponse({ success: false, error: parsed.error.flatten() }, 400);
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    const resendApiKey = Deno.env.get('RESEND_API_KEY');
    if (!supabaseUrl || !serviceRoleKey) {
      return jsonResponse({ success: false, error: 'Lead storage is not configured' }, 500);
    }
    if (!resendApiKey) {
      return jsonResponse({ success: false, error: 'Lead email is not configured' }, 500);
    }

    const supabase = createClient(supabaseUrl, serviceRoleKey);
    const { is_update: isUpdate, ...leadDetails } = parsed.data;
    const leadRecord = {
      ...leadDetails,
      job_title: leadDetails.job_title || null,
      phone: leadDetails.phone || null,
      partner_vendor: PARTNER_VENDOR,
      lead_source: LEAD_SOURCE,
    };

    let previousContactConsent = false;
    let lead;

    if (isUpdate) {
      const { data: existingLead, error: lookupError } = await supabase
        .from('leads')
        .select('contact_consent')
        .eq('assessment_id', leadRecord.assessment_id)
        .maybeSingle();

      if (lookupError) {
        console.error('Existing lead lookup failed:', lookupError.message);
        return jsonResponse({ success: false, error: 'The existing lead could not be checked' }, 500);
      }
      if (!existingLead) {
        return jsonResponse({ success: false, error: 'No existing lead was found for this assessment' }, 404);
      }

      previousContactConsent = existingLead.contact_consent;
      const { data: updatedLead, error: updateError } = await supabase
        .from('leads')
        .update(leadRecord)
        .eq('assessment_id', leadRecord.assessment_id)
        .select()
        .single();

      if (updateError) {
        console.error('Lead update failed:', updateError.message);
        return jsonResponse({ success: false, error: 'The lead could not be updated' }, 500);
      }
      lead = updatedLead;
    } else {
      const { data: newLead, error: storageError } = await supabase
        .from('leads')
        .upsert(leadRecord, { onConflict: 'assessment_id' })
        .select()
        .single();

      if (storageError) {
        console.error('Lead storage failed:', storageError.message);
        return jsonResponse({ success: false, error: 'The lead could not be stored' }, 500);
      }
      lead = newLead;
    }

    const deliveryActions = getLeadDeliveryActions(isUpdate, previousContactConsent, lead.contact_consent);

    if (deliveryActions.email) {
      const emailResponse = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: EMAIL_ADDRESSES.from,
          to: [EMAIL_ADDRESSES.to],
          subject: isUpdate
            ? `Updated Provision 29 assessment lead - consent given - ${lead.company_name}`
            : `New Provision 29 assessment lead - ${lead.company_name} (${lead.percentage}%, ${lead.maturity_level})`,
          html: `<p>A new Provision 29 assessment lead has been submitted.</p>${leadEmailTable(lead)}`,
        }),
      });

      if (!emailResponse.ok) {
        console.error('Lead notification email failed with status:', emailResponse.status);
        return jsonResponse({ success: false, stored: true, error: 'The lead was stored, but the notification email could not be sent' }, 502);
      }
    }

    const webhookUrl = Deno.env.get('LEAD_WEBHOOK_URL');
    if (webhookUrl && deliveryActions.webhook) {
      const webhookResponse = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...lead, Partner_Vendor: PARTNER_VENDOR }),
      });
      if (!webhookResponse.ok) {
        console.error('Partner webhook failed with status:', webhookResponse.status);
        return jsonResponse({ success: false, stored: true, emailed: true, error: 'The lead was stored and emailed, but the partner webhook failed' }, 502);
      }
    }

    return jsonResponse({ success: true, assessment_id: lead.assessment_id });
  } catch (error) {
    console.error('Lead submission failed:', error instanceof Error ? error.message : 'Unknown error');
    return jsonResponse({ success: false, error: 'The lead could not be submitted' }, 500);
  }
});
