export const getLeadDeliveryActions = (
  isUpdate: boolean,
  previousContactConsent: boolean,
  contactConsent: boolean,
) => {
  const consentGivenOnUpdate = isUpdate && !previousContactConsent && contactConsent;

  return {
    email: !isUpdate || consentGivenOnUpdate,
    webhook: contactConsent && (!isUpdate || consentGivenOnUpdate),
  };
};
