import success from '../../../../../public/successes.gif';
import Button from '../../../../common/Button';

const Finish = ({
  setActiveTab,
}: {
  setActiveTab: (tabIndex: number) => void;
}) => {
  return (
    <div>
      <div className="text-center p-6 flex flex-col items-center justify-center">
        <div className="w-80 flex justify-center">
          <img src={success} alt="Success" className="w-full h-auto" />
        </div>
        <h2 className="text-2xl font-bold text-secondary dark:text-primary mt-1">
          Congratulations!
        </h2>
        <p className="text-lg text-gray-700 dark:text-white mt-2">
          Your product has been successfully added!
        </p>
      </div>
      <div className="flex justify-between mt-6">
        <Button
          onClick={() => setActiveTab(2)}
          className="bg-primary text-secondary px-6 py-3 rounded-md"
        >
          ← Back to Previous
        </Button>
      </div>
    </div>
  );
};

export default Finish;
