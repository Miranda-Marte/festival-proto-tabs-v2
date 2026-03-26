"use client";

import { useLayoutEffect, useMemo, useState } from "react";
import type { PlanEntity } from "@/data/types";
import {
  PARTNER_HOTEL_ADDRESS_LINE,
  PARTNER_HOTEL_AMENITIES,
  PARTNER_HOTEL_CANCELLATION_NOTE,
  PARTNER_HOTEL_MAP_URL,
  PARTNER_HOTEL_RATING_LINE,
  PARTNER_HOTEL_ROOMS,
  PARTNER_HOTEL_TAG_DISTANCE,
  PARTNER_HOTEL_TAG_SHUTTLE,
  computeHotelRoomPriceEur,
} from "@/data/hotelPartnerConfigure";
import cardStyles from "@/components/figma/EntityCard.module.css";
import { CollapsibleList } from "./CollapsibleList";
import { HotelImageStrip } from "./HotelImageStrip";
import styles from "./plan.module.css";

type Props = {
  entity: PlanEntity;
  galleryUrls: string[];
  formattedFromPrice: string;
  onAddRoom: (variants: Record<string, string>) => void;
  registerFooterAdd: (fn: () => void) => void;
  /** Mismo handler que el footer Add to cart (ref registrada en useLayoutEffect). */
  triggerAddToCart: () => void;
};

const ADULT_MIN = 1;
const ADULT_MAX = 4;
const CHILD_MAX = 4;
const INFANT_MAX = 2;

function GuestStepper({
  label,
  hint,
  value,
  min,
  max,
  disabled,
  onChange,
  decLabel,
  incLabel,
}: {
  label: string;
  hint: string;
  value: number;
  min: number;
  max: number;
  disabled?: boolean;
  onChange: (next: number) => void;
  decLabel: string;
  incLabel: string;
}) {
  return (
    <div className={styles.hotelGuestStepperRow}>
      <div className={styles.hotelGuestStepperTitles}>
        <span className={styles.hotelGuestStepperLabel}>{label}</span>
        <span className={styles.hotelGuestStepperHint}>{hint}</span>
      </div>
      <div className={styles.hotelGuestStepperQtyWrap}>
      <div className={cardStyles.qty} role="group" aria-label={label}>
        <button
          type="button"
          className={cardStyles.qtyBtnMinus}
          aria-label={decLabel}
          disabled={disabled || value <= min}
          onClick={() => onChange(Math.max(min, value - 1))}
        >
          <svg
            className={cardStyles.qtyMinusIcon}
            viewBox="0 0 24 24"
            width={14}
            height={14}
            aria-hidden
          >
            <rect
              x={5}
              y={11}
              width={14}
              height={2}
              rx={0.5}
              fill="currentColor"
            />
          </svg>
        </button>
        <span className={cardStyles.qtyValue}>{value}</span>
        <button
          type="button"
          className={cardStyles.qtyBtnPlus}
          aria-label={incLabel}
          disabled={disabled || value >= max}
          onClick={() => onChange(Math.min(max, value + 1))}
        >
          +
        </button>
      </div>
      </div>
    </div>
  );
}

export function HotelPartnerConfigureBody({
  entity,
  galleryUrls,
  formattedFromPrice,
  onAddRoom,
  registerFooterAdd,
  triggerAddToCart,
}: Props) {
  const nightsAxis = entity.variantAxes?.find((a) => a.id === "nights");
  const nightOptions = nightsAxis?.options ?? ["1", "2", "3"];
  const baseNightlyEur = entity.price;

  const [nightsByRoom, setNightsByRoom] = useState<Record<string, string>>(
    () => {
      const init: Record<string, string> = {};
      PARTNER_HOTEL_ROOMS.forEach((r) => {
        init[r.roomOption] = nightOptions[0] ?? "1";
      });
      return init;
    },
  );

  const [selectedRoomOption, setSelectedRoomOption] = useState(
    () => PARTNER_HOTEL_ROOMS[0]?.roomOption ?? "Single",
  );

  const [adults, setAdults] = useState(1);
  const [childrenCount, setChildrenCount] = useState(0);
  const [infants, setInfants] = useState(0);

  const heroImages = useMemo(
    () => (galleryUrls.length > 0 ? galleryUrls : []),
    [galleryUrls],
  );

  const fmtEur = useMemo(
    () =>
      new Intl.NumberFormat("en-EU", {
        style: "currency",
        currency: "EUR",
        maximumFractionDigits: 0,
      }),
    [],
  );

  useLayoutEffect(() => {
    registerFooterAdd(() => {
      onAddRoom({
        room: selectedRoomOption,
        nights:
          nightsByRoom[selectedRoomOption] ?? nightOptions[0] ?? "1",
        adults: String(adults),
        children: String(childrenCount),
        infants: String(infants),
      });
    });
  }, [
    registerFooterAdd,
    selectedRoomOption,
    nightsByRoom,
    nightOptions,
    onAddRoom,
    adults,
    childrenCount,
    infants,
  ]);

  const titleTagsRow = (
    <div className={styles.hotelConfigureTitleTags}>
      <span className={cardStyles.entityListingTag}>
        {PARTNER_HOTEL_TAG_DISTANCE}
      </span>
      <span className={cardStyles.entityListingTag}>
        {PARTNER_HOTEL_TAG_SHUTTLE}
      </span>
    </div>
  );

  return (
    <div
      className={`${styles.hotelConfigureRoot} ${cardStyles.cardDesignTokens}`}
    >
      {heroImages.length > 0 ? (
        <div className={styles.hotelConfigureHeroSlot}>
          <div className={styles.hotelConfigureHeroFrame}>
            <HotelImageStrip
              images={heroImages}
              title={entity.name}
              variant="hero"
            />
          </div>
          <h2 className={styles.hotelConfigureHeroTitleBelow}>{entity.name}</h2>
          {titleTagsRow}
        </div>
      ) : (
        <>
          <p className={styles.hotelConfigureHotelName}>{entity.name}</p>
          {titleTagsRow}
        </>
      )}

      <p className={styles.hotelConfigureRating}>{PARTNER_HOTEL_RATING_LINE}</p>

      <p className={styles.hotelConfigureAddress}>
        {PARTNER_HOTEL_ADDRESS_LINE}{" "}
        <a
          className={styles.hotelConfigureMapLink}
          href={PARTNER_HOTEL_MAP_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          View on map
        </a>
      </p>

      <div className={styles.hotelConfigureKeyBlock}>
        <p className={styles.hotelConfigurePriceRow}>
          <span className={cardStyles.fees}>From </span>
          <span className={styles.hotelConfigurePriceValue}>
            {formattedFromPrice}
          </span>
          <span className={styles.hotelConfigurePriceNight}> / night</span>
        </p>
        <span className={styles.hotelConfigureCancellationTag}>
          {PARTNER_HOTEL_CANCELLATION_NOTE}
        </span>
      </div>

      <div className={styles.hotelConfigureAmenities}>
        <span className={styles.modalSubsectionHeading}>Amenities</span>
        <CollapsibleList
          lines={PARTNER_HOTEL_AMENITIES}
          seeAllLabel="See all"
          maxItemsWhenCollapsed={5}
        />
      </div>

      <div
        className={styles.hotelConfigureGuests}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
      >
        <div className={styles.hotelConfigureGuestsHeader}>
          <span className={styles.modalSubsectionHeading}>Guests</span>
          <p className={styles.hotelConfigureGuestsLead}>
            Set guests and nights, then compare room totals below.
          </p>
        </div>
        <div className={styles.hotelConfigureGuestsGrid}>
          <GuestStepper
            label="Adults"
            hint="(18+)"
            value={adults}
            min={ADULT_MIN}
            max={ADULT_MAX}
            onChange={setAdults}
            decLabel="Decrease adults"
            incLabel="Increase adults"
          />
          <GuestStepper
            label="Children"
            hint="(2–17)"
            value={childrenCount}
            min={0}
            max={CHILD_MAX}
            onChange={setChildrenCount}
            decLabel="Decrease children"
            incLabel="Increase children"
          />
          <GuestStepper
            label="Infants"
            hint="(Under 2)"
            value={infants}
            min={0}
            max={INFANT_MAX}
            onChange={setInfants}
            decLabel="Decrease infants"
            incLabel="Increase infants"
          />
        </div>
      </div>

      <div className={styles.hotelConfigureRoomList}>
        <span className={styles.modalSubsectionHeading}>Room type</span>
        {PARTNER_HOTEL_ROOMS.map((room) => {
          const selected = selectedRoomOption === room.roomOption;
          const nightsStr = nightsByRoom[room.roomOption] ?? nightOptions[0] ?? "1";
          const nightsNum = Math.max(1, parseInt(nightsStr, 10) || 1);
          const cardTotal = computeHotelRoomPriceEur({
            roomOption: room.roomOption,
            nights: nightsNum,
            adults,
            children: childrenCount,
            infants,
            baseNightlyEur,
          });
          const perNight = cardTotal / nightsNum;
          const payingGuests = adults + childrenCount;
          let priceSub = `${fmtEur.format(perNight)} / night · includes ${payingGuests} guest${payingGuests !== 1 ? "s" : ""}`;
          if (infants > 0) {
            priceSub += ` · ${infants} infant${infants !== 1 ? "s" : ""} (under 2)`;
          }

          return (
            <div
              key={room.roomOption}
              className={
                selected
                  ? `${styles.hotelRoomCard} ${styles.hotelRoomCardSelected}`
                  : `${styles.hotelRoomCard} ${styles.hotelRoomCardInactive}`
              }
              onClick={() => setSelectedRoomOption(room.roomOption)}
            >
              <div className={styles.hotelRoomCardMedia}>
                <HotelImageStrip
                  images={room.imageUrls}
                  title={room.title}
                  variant="room"
                />
              </div>
              <div className={styles.hotelRoomCardBody}>
                <p className={styles.hotelRoomCardTitle}>{room.title}</p>
                <p className={styles.hotelRoomCardDesc}>{room.shortDescription}</p>
                <p className={styles.hotelRoomCardSpecs}>{room.specs}</p>
                <div
                  className={`${cardStyles.cardDesignTokens} ${styles.hotelRoomNights}`}
                >
                  <span className={styles.hotelRoomNightsLabel}>Nights</span>
                  <div className={cardStyles.selectionGroup} role="group" aria-label="Nights">
                    {nightOptions.map((n) => {
                      const roomKey = room.roomOption;
                      const isOn =
                        selected &&
                        (nightsByRoom[roomKey] ?? nightOptions[0]) === n;
                      return (
                        <button
                          key={n}
                          type="button"
                          className={
                            isOn
                              ? `${cardStyles.pill} ${cardStyles.pillSelected}`
                              : cardStyles.pill
                          }
                          aria-pressed={isOn}
                          onClick={() => {
                            setSelectedRoomOption(room.roomOption);
                            setNightsByRoom((prev) => ({
                              ...prev,
                              [roomKey]: n,
                            }));
                          }}
                        >
                          {n}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className={styles.hotelRoomCardPurchaseBlock}>
                  <div className={styles.hotelRoomCardPriceBlock} aria-live="polite">
                    <p className={styles.hotelRoomCardPriceTotal}>
                      {fmtEur.format(cardTotal)}{" "}
                      <span className={styles.hotelRoomCardPriceTotalLabel}>total</span>
                    </p>
                    <p className={styles.hotelRoomCardPriceSub}>{priceSub}</p>
                  </div>
                  {selected ? (
                    <div
                      className={cardStyles.actionsRow}
                      onClick={(e) => e.stopPropagation()}
                      onKeyDown={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        className={cardStyles.cta}
                        onClick={(e) => {
                          e.stopPropagation();
                          triggerAddToCart();
                        }}
                      >
                        Add to cart
                      </button>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
