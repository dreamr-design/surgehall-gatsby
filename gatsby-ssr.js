import React from 'react';
import site from './site.config';

// The fonts, the stylesheet and every other head line the pages share
const DocumentHead = () => (
<>
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
<link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800;900&family=JetBrains+Mono:wght@500;700&family=Schibsted+Grotesk:wght@400;500;700&display=swap" rel="stylesheet" />

<link rel="stylesheet" href="/assets/css/styles.css" />
<link rel="preload" href="/assets/js/main.js" as="script" />
</>
);

// The services' scripts, after the app
const ServiceScripts = () => (
<>
{site.chatsy_agent_id && (<>
<script src="https://cdn.jsdelivr.net/npm/chatsy@latest/dist/chatsy.min.js" data-agent-id={site.chatsy_agent_id} data-button-background-color="#ff3b30" data-button-text-color="#000000"></script>
</>)}{' '}
{site.slapform_form_id && (<>
<script src="https://cdn.jsdelivr.net/npm/slapform@latest/dist/slapform.min.js" defer></script>
</>)}

</>
);

export const onRenderBody = ({ setHtmlAttributes, setHeadComponents, setPostBodyComponents }) => {
  setHtmlAttributes({ lang: 'en' });
  setHeadComponents([<DocumentHead key="document-head" />]);
  setPostBodyComponents([<ServiceScripts key="service-scripts" />]);
};
