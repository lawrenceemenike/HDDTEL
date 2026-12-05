import { OFFICES_FACILITIES_CONTENT } from '@/content/companyIntroduction';
import styles from './OfficesFacilitiesTable.module.css';

export function OfficesFacilitiesTable() {
  return (
    <section
      id="offices-facilities"
      className={styles.section}
      aria-labelledby="offices-heading"
    >
      <div className="container">
        <div className={styles.headerBlock}>
          <span className={styles.cyanSlash} aria-hidden="true" />
          <h2 id="offices-heading" className={styles.heading}>
            {OFFICES_FACILITIES_CONTENT.heading}
          </h2>
        </div>

        {/* Desktop & Tablet Semantic Table (>=768px) */}
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">LOCATION</th>
                <th scope="col">ADDRESS</th>
                <th scope="col">ROLE</th>
                <th scope="col">FACILITY</th>
              </tr>
            </thead>
            <tbody>
              {OFFICES_FACILITIES_CONTENT.items.map((item) => (
                <tr key={item.id}>
                  <td className={styles.cellLocation}>{item.label}</td>
                  <td className={styles.cellAddress}>{item.address}</td>
                  <td className={styles.cellRole}>{item.role}</td>
                  <td className={styles.cellFacility}>{item.facility}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Key/Value Cards (<768px, zero horizontal scroll) */}
        <div className={styles.mobileList}>
          {OFFICES_FACILITIES_CONTENT.items.map((item) => (
            <article key={item.id} className={styles.mobileCard}>
              <h3 className={styles.mobileTitle}>{item.label}</h3>
              <dl className={styles.mobileSpecs}>
                <div className={styles.mobileSpecRow}>
                  <dt className={styles.mobileKey}>ADDRESS</dt>
                  <dd className={styles.mobileVal}>{item.address}</dd>
                </div>
                <div className={styles.mobileSpecRow}>
                  <dt className={styles.mobileKey}>ROLE</dt>
                  <dd className={styles.mobileVal}>{item.role}</dd>
                </div>
                <div className={styles.mobileSpecRow}>
                  <dt className={styles.mobileKey}>FACILITY</dt>
                  <dd className={styles.mobileVal}>{item.facility}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
