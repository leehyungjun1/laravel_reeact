import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout.jsx";
import {Head, Link, router} from "@inertiajs/react";
import Pagination from "@/Components/Pagination.jsx";
import {
  TASK_STATUS_TEXT_MAP,
  TASK_STATUS_CLASS_MAP
} from "@/constants.jsx";
import TextInput from "@/Components/TextInput.jsx";
import SelectInput from "@/Components/SelectInput.jsx";
import {ChevronUpIcon, ChevronDownIcon } from "@heroicons/react/16/solid/index.js";
import TableHeading from "@/Components/TableHeading.jsx";
import TaskTable from "@/Pages/Task/TaskTable.jsx";

export default function Index({auth, tasks, queryParams = null })
{

  return (
    <AuthenticatedLayout user={auth.user} header={
      <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
        Tasks
      </h2>
    }>
    <Head title="Tasks" />
    <div className="py-12">
      <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg dark:bg-gray-800">
          <div className="p-6 text-gray-900 dark:text-gray-100">
            <TaskTable tasks={tasks} queryParams={queryParams}/>
          </div>
        </div>
      </div>
    </div>
    </AuthenticatedLayout>
  )
}
