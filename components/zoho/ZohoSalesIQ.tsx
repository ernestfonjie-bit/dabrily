'use client'

import Script from 'next/script'

interface ZohoSalesIQProps {
  widgetCode?: string
}

export default function ZohoSalesIQ({ widgetCode }: ZohoSalesIQProps) {
  if (!widgetCode) return null

  return (
    <Script
      id="zoho-salesiq"
      strategy="lazyOnload"
      dangerouslySetInnerHTML={{
        __html: `
          var $zoho=$zoho || {};
          $zoho.salesiq = $zoho.salesiq || {widgetcode: "${widgetCode}", values:{}, ready: function(){}};
          var d=document;
          s=d.createElement("script");
          s.type="text/javascript";
          s.id="zsiqscript";
          s.defer=true;
          s.src="https://salesiq.zohopublic.com/widget";
          t=d.getElementsByTagName("script")[0];
          t.parentNode.insertBefore(s,t);
        `,
      }}
    />
  )
}
