import InputField from "../../../../common/Input With Value";
import { schedule } from "./config/constants";

const Schedule = () => {
  return (
    <div>
      <div className="border-b mb-4">
        <h1 className="text-xl text-primary">Schedule</h1>
        <h2 className="text-gray-400 mb-3">
          Set the start, end, and reminder date for the schedule.
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {schedule.map((input) => (
          <InputField key={input.name} {...input} />
        ))}
      </div>
    </div>
  );
};

export default Schedule;
