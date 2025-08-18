import { AdvocateTableProps } from '@/app/types'
import { AdvocatesTableRow } from './AdvocatesTableRow'

export const AdvocatesTable = ({
  columns,
  filteredData
}: AdvocateTableProps) => {
  return (
    <table className='w-8/12'>
      <thead className='bg-green-900 text-white'>
        <tr>
          {columns.map((header, index) => (
            <th key={index} className='text-left text-white pr-4'>
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {filteredData.map(advocate => (
          <AdvocatesTableRow key={advocate.id} data={advocate} />
        ))}
      </tbody>
    </table>
  )
}
