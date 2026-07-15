import React from "react";
import Card from "./card";
import { formatRelativeTime } from "../../utils/formatDate";
import { getFileUrl } from "../../api/apiClient";

const resolveLogo = (logo) => (logo?.startsWith("/uploads") ? getFileUrl(logo) : logo);

const Cards = ({ data, darkTheme }) => {
  return (
    <div
      className="cards-container"
      style={{ height: data.length < 11 ? "auto" : "" }}>
      {data.map((job) => {
        const { _id, company, logo, logoBackground, position, postedAt, contract, location } = job;
        return (
          <Card
            details={{
              id: _id,
              company,
              logo: resolveLogo(logo),
              logoBackground,
              position,
              postedAt: formatRelativeTime(postedAt),
              contract,
              location,
            }}
            key={_id}
            darkTheme={darkTheme}
          />
        );
      })}
    </div>
  );
};

export default Cards;
