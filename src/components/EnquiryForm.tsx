import { FormEvent, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { Language, TRANSLATIONS } from '../data/translations';
import { SERVICE_CATEGORIES } from '../data/services';
import { buildWhatsAppLink } from '../data/config';

interface Props {
  lang: Language;
}

export function EnquiryForm({ lang }: Props) {
  const t = TRANSLATIONS[lang];
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [service, setService] = useState('');
  const [eventType, setEventType] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventLocation, setEventLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedMobile = mobile.replace(/\D/g, '');
    if (!name.trim() || cleanedMobile.length < 10 || !service.trim()) {
      setError(t.contact.validationError);
      return;
    }
    setError('');

    const message =
      lang === 'mr'
        ? [
            'नमस्कार *जय भद्रा फोटोग्राफी* (अनुराग जाधव),',
            'मला खालील सेवेबद्दल चौकशी करायची आहे:',
            '',
            `*नाव:* ${name.trim()}`,
            `*मोबाईल नंबर:* ${mobile.trim()}`,
            `*आवश्यक सेवा:* ${service}`,
            eventType.trim() ? `*कार्यक्रमाचा प्रकार:* ${eventType.trim()}` : '',
            eventDate ? `*कार्यक्रमाची तारीख:* ${eventDate}` : '',
            eventLocation.trim() ? `*ठिकाण:* ${eventLocation.trim()}` : '',
            notes.trim() ? `*अधिक माहिती:* ${notes.trim()}` : '',
          ]
            .filter(Boolean)
            .join('\n')
        : [
            'Hello *Jay Bhadra Photography* (Anurag Jadhav),',
            'I would like to enquire about the following service:',
            '',
            `*Name:* ${name.trim()}`,
            `*Mobile Number:* ${mobile.trim()}`,
            `*Required Service:* ${service}`,
            eventType.trim() ? `*Event Type:* ${eventType.trim()}` : '',
            eventDate ? `*Event Date:* ${eventDate}` : '',
            eventLocation.trim() ? `*Event Location:* ${eventLocation.trim()}` : '',
            notes.trim() ? `*Additional Requirements:* ${notes.trim()}` : '',
          ]
            .filter(Boolean)
            .join('\n');

    window.open(buildWhatsAppLink(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
      <h3>{t.contact.formTitle}</h3>
      <p className="enquiry-form__sub">{t.contact.formSubtitle}</p>

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="c-name">{t.contact.fields.name}</label>
          <input
            id="c-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.contact.fields.namePlaceholder}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="c-mobile">{t.contact.fields.mobile}</label>
          <input
            id="c-mobile"
            type="tel"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder={t.contact.fields.mobilePlaceholder}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="c-service">{t.contact.fields.service}</label>
          <select
            id="c-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            required
          >
            <option value="">{t.contact.fields.servicePlaceholder}</option>
            {SERVICE_CATEGORIES.filter((s) => s.enabled).map((s) => {
              const label = lang === 'mr' ? s.titleMr : s.titleEn;
              return (
                <option key={s.id} value={label}>
                  {label}
                </option>
              );
            })}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="c-event">{t.contact.fields.eventType}</label>
          <input
            id="c-event"
            type="text"
            value={eventType}
            onChange={(e) => setEventType(e.target.value)}
            placeholder={t.contact.fields.eventTypePlaceholder}
          />
        </div>

        <div className="form-group">
          <label htmlFor="c-date">{t.contact.fields.eventDate}</label>
          <input
            id="c-date"
            type="date"
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="c-location">{t.contact.fields.eventLocation}</label>
          <input
            id="c-location"
            type="text"
            value={eventLocation}
            onChange={(e) => setEventLocation(e.target.value)}
            placeholder={t.contact.fields.eventLocationPlaceholder}
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="c-notes">{t.contact.fields.notes}</label>
        <textarea
          id="c-notes"
          rows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={t.contact.fields.notesPlaceholder}
        />
      </div>

      {error && <p className="form-error" role="alert">{error}</p>}

      <button type="submit" className="btn btn-whatsapp form-submit">
        <MessageCircle size={18} />
        <span>{t.contact.submitBtn}</span>
      </button>
    </form>
  );
}
