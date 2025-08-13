
import React, { useState, useCallback } from 'react';
import { LicenseData } from './types';
import { generateAstronautBio } from './services/geminiService';
import Header from './components/Header';
import LicenseForm from './components/LicenseForm';
import LicenseCard from './components/LicenseCard';
import LoadingSpinner from './components/LoadingSpinner';

const App: React.FC = () => {
  const [name, setName] = useState<string>('');
  const [licenseData, setLicenseData] = useState<LicenseData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateLicense = useCallback(async () => {
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setLicenseData(null);

    try {
      const bio = await generateAstronautBio(name);
      const newLicense: LicenseData = {
        name: name.trim(),
        bio: bio,
        photoUrl: `https://picsum.photos/seed/${name.trim()}/400/400`,
        licenseId: `RSA-${Date.now().toString().slice(-8)}`,
        issueDate: new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        }),
      };
      setLicenseData(newLicense);
    } catch (err) {
      console.error(err);
      setError('Failed to generate license. The space AI might be busy exploring new galaxies. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [name]);


  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-roboto">
      <div 
        className="absolute top-0 left-0 w-full h-full bg-cover bg-center opacity-10"
        style={{backgroundImage: "url('https://picsum.photos/seed/space/1920/1080')"}}
      ></div>
      <div className="relative z-10 container mx-auto px-4 py-8 flex flex-col items-center">
        <Header />
        
        <main className="w-full max-w-2xl mt-8">
          <p className="text-center text-lg text-gray-400 mb-8">
            Enter your name to be officially inducted into the Rwanda Space Agency's elite astronaut corps and receive your digital license.
          </p>

          <LicenseForm 
            name={name}
            setName={setName}
            onSubmit={handleGenerateLicense}
            isLoading={isLoading}
          />

          {error && (
            <div className="mt-6 bg-red-900/50 border border-red-500 text-red-300 px-4 py-3 rounded-lg text-center" role="alert">
              <strong className="font-bold">Error: </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          )}

          <div className="mt-12 w-full flex justify-center">
            {isLoading && <LoadingSpinner />}
            {licenseData && !isLoading && <LicenseCard data={licenseData} />}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
