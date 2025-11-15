import { useState } from 'react';
import Tabs from './partials/Tabs';
import GeneralDetails from './partials/GeneralDetails';
import ProductImages from './partials/ProductImages';
import MetaData from './partials/MetaData';
import Finish from './partials/Finish';

const AddProduct = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="max-w-full  mx-6 mt-6">
      <div></div>
      <div className="bg-white dark:bg-secondary/70 border border-secondary dark:border-white/40 p-6 rounded-lg shadow-md">
        <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />
        {activeTab === 0 && <GeneralDetails setActiveTab={setActiveTab} />}
        {activeTab === 1 && <ProductImages setActiveTab={setActiveTab} />}
        {activeTab === 2 && <MetaData setActiveTab={setActiveTab} />}
        {activeTab === 3 && <Finish setActiveTab={setActiveTab} />}
      </div>
    </div>
  );
};

export default AddProduct;
