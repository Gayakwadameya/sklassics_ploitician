// import{useState,type FormEvent}from'react';import{Phone,Mail,MapPin}from'lucide-react';import{sendInquiry}from'../api';import{useSite}from'../main';import{SiteContentSections}from'../components/SiteContentSections';
// const initial={name:'',phone:'',email:'',requirement_type:'Property',message:''};
// export function Contact(){
//  const{organization:o,page_content:p}=useSite(),[form,setForm]=useState(initial),[status,setStatus]=useState('');
//  const submit=async(e:FormEvent)=>{e.preventDefault();try{const r:any=await sendInquiry(form);setStatus(`${r.message}. Reference: ${r.inquiry_id}`);setForm(initial)}catch(e:any){setStatus(e.message)}};
//  return <>
//   <section className="page-hero"><span>CONTACT</span><h1>{p.contact_title||'Let’s discuss your requirement'}</h1><p>{p.contact_text}</p></section>
//   <SiteContentSections sections={p.page_sections?.contact||[]}/>
//   <section className="
// "><div className="contact-info"><h2>Reach our team</h2><p><Phone/><span>{o.phone}<small>{o.alternate_phone}</small></span></p><p><Mail/><span>{o.email}</span></p><p><MapPin/><span>{o.address}<small>{o.city}, {o.state} {o.pincode}</small></span></p></div><form className="contact-form" onSubmit={submit}><label>Name *<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label><label>Phone *<input required value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/></label><label>Email<input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label><label>Requirement<select value={form.requirement_type} onChange={e=>setForm({...form,requirement_type:e.target.value})}><option>Property</option><option>Civil Works</option><option>Carpenter</option><option>Plumber</option><option>Electrician</option><option>Construction</option><option>Other</option></select></label><label className="full">Message<textarea value={form.message} onChange={e=>setForm({...form,message:e.target.value})}/></label><button className="primary">Submit inquiry</button>{status&&<p className="status-message">{status}</p>}</form></section>
//  </>;
// }

import { useState, type FormEvent } from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { sendInquiry } from '../api';
import { useSite } from '../main';
import { SiteContentSections } from '../components/SiteContentSections';

const initial = {
  name: '',
  phone: '',
  email: '',
  requirement_type: 'Property',
  message: ''
};

export function Contact() {
  const { organization: o, page_content: p } = useSite();
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState('');

  const submit = async (e: FormEvent) => {
    e.preventDefault();

    try {
      const r: any = await sendInquiry(form);
      setStatus(`${r.message}. Reference: ${r.inquiry_id}`);
      setForm(initial);
    } catch (e: any) {
      setStatus(e.message);
    }
  };

  return (
    <>
      <section className="page-hero">
        <span>CONTACT</span>
        <h1>{p.contact_title || 'Let’s discuss your requirement'}</h1>
        <p>{p.contact_text}</p>
      </section>

      <SiteContentSections sections={p.page_sections?.contact || []} />

      <section className="section contact-grid">

        <div className="contact-info">
          <span className="contact-eyebrow">GET IN TOUCH</span>
          <h2>Reach our team</h2>
          <p className="contact-description">
            Have a question or need assistance? Get in touch with our team.
          </p>

          <div className="contact-detail">
            <div className="contact-icon">
              <Phone />
            </div>
            <div className="contact-detail-text">
              <small>PHONE</small>
              <strong>{o.phone || 'Phone number not provided'}</strong>
              {o.alternate_phone && (
                <span>{o.alternate_phone}</span>
              )}
            </div>
          </div>

          <div className="contact-detail">
            <div className="contact-icon">
              <Mail />
            </div>
            <div className="contact-detail-text">
              <small>EMAIL</small>
              <strong>{o.email || 'Email address not provided'}</strong>
            </div>
          </div>

          <div className="contact-detail">
            <div className="contact-icon">
              <MapPin />
            </div>
            <div className="contact-detail-text">
              <small>OFFICE ADDRESS</small>
              <strong>{o.address || 'Address not provided'}</strong>
              <span>
                {[o.city, o.state, o.pincode]
                  .filter(Boolean)
                  .join(', ') || 'Location not provided'}
              </span>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={submit}>
          <div className="contact-form-heading">
            <span>SEND A MESSAGE</span>
            <h2>Let's start a conversation</h2>
            <p>Fill in your details and our team will get back to you.</p>
          </div>

          <label>
            Name *
            <input
              required
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
            />
          </label>

          <label>
            Phone *
            <input
              required
              value={form.phone}
              onChange={e => setForm({ ...form, phone: e.target.value })}
            />
          </label>

          <label>
            Email
            <input
              type="email"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
            />
          </label>

          <label>
            Requirement
            <select
              value={form.requirement_type}
              onChange={e =>
                setForm({ ...form, requirement_type: e.target.value })
              }
            >
              <option>Property</option>
              <option>Civil Works</option>
              <option>Carpenter</option>
              <option>Plumber</option>
              <option>Electrician</option>
              <option>Construction</option>
              <option>Other</option>
            </select>
          </label>

          <label className="full">
            Message
            <textarea
              value={form.message}
              onChange={e => setForm({ ...form, message: e.target.value })}
            />
          </label>

          <button className="primary" type="submit">
            Submit inquiry
          </button>

          {status && <p className="status-message">{status}</p>}
        </form>

      </section>
    </>
  );
}
