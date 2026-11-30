import { useEffect } from 'react';
import { toast } from 'react-toastify';
import PlaceAutoCompleteElementWrapper from './PlaceAutoCompleteElementWrapper';
import { card, cardBody } from './checkoutUi';
import { PICKUP_DELIVERY_ENABLED, STUDIO } from '../config/checkoutConfig';

// One of the two ways to get sneakers to us
const MethodOption = ({ selected, onSelect, title, description, badge }) => (
  <button type="button" role="radio" aria-checked={selected} onClick={onSelect} className={`kkco-opt ${selected ? 'on' : ''}`}>
    <span className="dot" aria-hidden="true" />
    <b>{title}</b>
    <small>{description}</small>
    {badge && <span className="tag">{badge}</span>}
  </button>
);

const DeliveryInformationCard = (props) => {
  // Choosing drop-off clears any addresses already picked
  useEffect(() => {
    if (props.isSelfHandled) {
      props.handlePlaceSelect(null, 'pickup', true);
      props.handlePlaceSelect(null, 'delivery', true);
      props.setUseSame(false);
      // Only when the customer switches; drop-off is the default while pickup is paused.
      if (PICKUP_DELIVERY_ENABLED) toast.info('Drop-off selected. No pickup or delivery fees will be charged.');
    }
  }, [props.isSelfHandled]);

  return (
    <section className={card} aria-labelledby="pickup-title">
      <div className={cardBody}>
        <div className="kkco-head">
          <h2 id="pickup-title" className="kkco-h">Pickup & delivery</h2>
          <p className="kkco-sub">How should your sneakers get to us and back?</p>
        </div>

        {!PICKUP_DELIVERY_ENABLED ? (
          <div className="kkco-note warn" style={{ marginTop: 4 }} role="note">
            <p style={{ margin: 0 }}>
              <strong>Pickup &amp; delivery is paused for now.</strong> Here&apos;s how to get your sneakers to us:
            </p>
            <ul style={{ gridTemplateColumns: '1fr' }}>
              {/* One span per item: the note's list items are flex rows */}
              <li><span>
                <strong>We arrange a Yango or Uber pickup:</strong> call{' '}
                <a href={STUDIO.tel}><strong>{STUDIO.phone}</strong></a> or{' '}
                <a href={STUDIO.whatsapp} target="_blank" rel="noopener noreferrer">message us on WhatsApp</a>.
              </span></li>
              <li><span>
                <strong>Send them with Yango or Uber</strong> to our studio:{' '}
                <a href={STUDIO.maps} target="_blank" rel="noopener noreferrer">{STUDIO.address}</a>.
              </span></li>
              <li><span><strong>Or drop them off yourself</strong> at the studio. No pickup or delivery fees.</span></li>
            </ul>
            <p style={{ margin: '8px 0 0' }}>Place your order below and we&apos;ll have it ready for when your sneakers arrive.</p>
          </div>
        ) : (
        <div role="radiogroup" aria-label="Pickup method" className="kkco-opts">
          <MethodOption
            selected={!props.isSelfHandled}
            onSelect={() => props.setIsSelfHandled(false)}
            title="We pick up & deliver"
            description="We collect your sneakers and bring them back clean."
          />
          <MethodOption
            selected={props.isSelfHandled}
            onSelect={() => props.setIsSelfHandled(true)}
            title="I'll drop off & collect"
            description="Bring them to our studio and pick them up when ready."
            badge="No pickup or delivery fees"
          />
        </div>
        )}

        {!props.isSelfHandled ? (
          <div style={{ marginTop: 24, display: 'grid', gap: 20 }}>
            <div>
              <p className="kkco-label">Pickup address <span className="req" aria-hidden="true">*</span></p>
              <PlaceAutoCompleteElementWrapper
                key={`pickup-${props.paymentView}`}
                onPlaceSelect={(loc) => props.handlePlaceSelect(loc, 'pickup')}
                currentInputValue={props.pickupInputValue}
                initialLocation={props.pickup}
                placeholder="Search for your pickup address"
                type="pickup"
                region={props.pickupRegion}
                onFocus={() => props.setActiveInput('pickup')}
                pickupTime={props.pickupTime}
                setPickupTime={props.setPickupTime}
                useSame={props.useSame}
              />
            </div>

            {/* Same address switch */}
            <label className="kkco-switch">
              <span>
                <b>Deliver to the same address</b>
                <small>Bring my sneakers back to the pickup address.</small>
              </span>
              <input
                type="checkbox"
                role="switch"
                checked={props.useSame}
                onChange={(e) => props.setUseSame(e.target.checked)}
                className="sr-only"
              />
              <span className="kkco-toggle" aria-hidden="true" />
            </label>

            {!props.useSame && (
              <div>
                <p className="kkco-label">Delivery address <span className="req" aria-hidden="true">*</span></p>
                <PlaceAutoCompleteElementWrapper
                  key={`delivery-${props.paymentView}`}
                  onPlaceSelect={(loc) => props.handlePlaceSelect(loc, 'delivery')}
                  currentInputValue={props.deliveryInputValue}
                  initialLocation={props.delivery}
                  placeholder="Search for your delivery address"
                  type="delivery"
                  region={props.deliveryRegion}
                  onFocus={() => props.setActiveInput('delivery')}
                  pickupTime={props.pickupTime}
                  setPickupTime={props.setPickupTime}
                  useSame={props.useSame}
                />
              </div>
            )}
          </div>
        ) : PICKUP_DELIVERY_ENABLED && (
          <div className="kkco-note" style={{ marginTop: 24 }}>
            Drop off your sneakers at our <strong>Achimota Golf Hills studio</strong> (search "KleanKickx" on Google Maps).
            Check our opening hours before you head out.
            <ul>
              {['No pickup or delivery fees', 'Bring your sneakers to the studio', 'Collect them when cleaning is done', 'Questions? Call +233 53 627 8834'].map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};

export default DeliveryInformationCard;
