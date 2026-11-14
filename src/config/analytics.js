const GA_MEASUREMENT_ID = 'G-CKGD21LXS2';
const GA_ADS_CONVERSION_ID = 'AW-17628468051';
// Fill these in after creating the corresponding conversion actions in Google Ads.
const GA_ADS_CONVERSION_LABELS = {
  quoteRequest: 'zdPzCNXw0qsdENOm9NVB',
  leadForm: 'zdPzCNXw0qsdENOm9NVB',
};

export function grantAnalyticsConsent() {
  if (typeof window.gtag !== 'function') return;
  window.gtag('consent', 'update', {
    analytics_storage: 'granted',
  });
}

export function denyAnalyticsConsent() {
  if (typeof window.gtag !== 'function') return;
  window.gtag('consent', 'update', {
    analytics_storage: 'denied',
  });
}

export function grantMarketingConsent() {
  if (typeof window.gtag !== 'function') return;
  window.gtag('consent', 'update', {
    ad_storage: 'granted',
  });
}

export function denyMarketingConsent() {
  if (typeof window.gtag !== 'function') return;
  window.gtag('consent', 'update', {
    ad_storage: 'denied',
  });
}

export function trackPageView(pagePath, pageTitle) {
  if (typeof window.gtag !== 'function') return;
  window.gtag('event', 'page_view', {
    page_path: pagePath,
    page_title: pageTitle,
    send_to: GA_MEASUREMENT_ID,
  });
}

export function trackEvent(eventName, params = {}) {
  if (typeof window.gtag !== 'function') return;
  window.gtag('event', eventName, {
    send_to: GA_MEASUREMENT_ID,
    ...params,
  });
}

export function trackGoogleAdsConversion({
  conversionLabel,
  value = 0,
  currency = 'INR',
  ...params
} = {}) {
  if (typeof window.gtag !== 'function' || !conversionLabel) return;

  window.gtag('event', 'conversion', {
    send_to: `${GA_ADS_CONVERSION_ID}/${conversionLabel}`,
    value,
    currency,
    ...params,
  });
}

export function trackQuoteRequestClick() {
  trackEvent('quote_request_click', { method: 'get_a_quote_button' });

  if (GA_ADS_CONVERSION_LABELS.quoteRequest) {
    trackGoogleAdsConversion({
      conversionLabel: GA_ADS_CONVERSION_LABELS.quoteRequest,
      conversion_type: 'quote_request_click',
    });
  }
}

export function trackLeadFormCompletion() {
  trackEvent('generate_lead', { form_name: 'contact' });

  if (GA_ADS_CONVERSION_LABELS.leadForm) {
    trackGoogleAdsConversion({
      conversionLabel: GA_ADS_CONVERSION_LABELS.leadForm,
      conversion_type: 'lead_form_completion',
    });
  }
}
