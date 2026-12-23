import React from "react";
import "./About.css";
import Translation from "../../../locale/Translation";
import { personalBranding } from "../../../static/personalBranding";

export default function About() {
  return (
    <div className="about__container">
      <div className="about__content">
        <img src="/favicon.svg" width="46" height="46" alt={personalBranding.extensionName} />
        <div className="about__info-container">
          <div className="about__row-item"><Translation value="extension_name" /><div>{personalBranding.extensionName}</div></div>
          <div className="about__row-item">Version<div>{process.env.REACT_APP_VERSION}</div></div>
          <div className="about__row-item"><Translation value="developer_info" /><div className="about__developer-info"><div>{personalBranding.name}</div><div className="about__developer-meta"><a href={personalBranding.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></div></div></div>
          <div className="about__row-item">
            <Translation value="supported_browsers" />
            <div>Chrome, Microsoft Edge</div>
          </div>
          <div className="about__row-item">
            <Translation value="permissions_needed" />
            <div>topSites, search, storage, tabs, bookmarks, favicon</div>
          </div>
          <div className="about__row-item">
            <Translation value="third_party_libraries" />
            <div>React 19, react-speech-recognition</div>
          </div>

          <div className="about__row-item"><Translation value="github" /><a href={personalBranding.github} target="_blank" rel="noreferrer">padmanabhansb08</a></div>
          <div className="about__row-item"><Translation value="privacy_policy" /><a href="/privacy.html" target="_blank" rel="noreferrer"><Translation value="privacy_policy" /></a></div>
        </div>
      </div>
    </div>
  );
}
