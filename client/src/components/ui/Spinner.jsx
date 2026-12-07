
import React from 'react';
import { TailSpin } from 'react-loader-spinner';

const Spinner = () => {
  return (
    <div className="flex min-h-[250px] w-full flex-col items-center justify-center">
      <TailSpin
        height={65}
        width={65}
        color="#164B36"
        radius="1"
        visible={true}
      />

      <p className="mt-4 text-sm font-medium tracking-wide text-[#A88A52]">
        Preparing your stay...
      </p>
    </div>
  );
};

export default Spinner;
