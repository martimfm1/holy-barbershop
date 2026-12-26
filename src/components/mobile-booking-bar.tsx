const BOOKING_URL = "https://online.bemarca.pt/#/online/web/ronybarbershop";

export function MobileBookingBar() {
  return (
    <div className="mobile-booking-bar" aria-label="Ações rápidas">
      <a
        className="mobile-booking-primary"
        href={BOOKING_URL}
        target="_blank"
        rel="noreferrer"
      >
        Marcar online <span aria-hidden="true">↗</span>
      </a>
      <a className="mobile-booking-call" href="tel:+351234096053">
        Ligar
      </a>
    </div>
  );
}
