import React, { createContext, useState, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
const ContactFormContext = createContext();

export const useContactFormContext = () => {
  return useContext(ContactFormContext);
};
export const ContactFormProvider = ({ children }) => {
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setError(false);
      setLoading(true);

      await new Promise(resolve => setTimeout(resolve, 800));
      await axios.post('http://localhost:3000/ContactUs', {
        full_name: name,
        email: email,
        phone_no: phone,
        subject: subject,
        description: description
      })
      alert('HEllo')

      setName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setDescription('');

      setLoading(false);
      navigate('/');
    } catch (error) {
      setError(true);
      setLoading(false);
    }
  };

  const contextValue = {
    name,
    setName,
    email,
    setEmail,
    phone,
    setPhone,
    subject,
    setSubject,
    description,
    setDescription,
    error,
    loading,
    handleSubmit,
  };

  return (
    <ContactFormContext.Provider value={contextValue}>
      {children}
    </ContactFormContext.Provider>
  );
};
