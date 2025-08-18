import { formatPhoneNumber } from '@/app/helpers/format-phone-number'
import { AdvocateTableRowProps } from '@/app/types'
import { useState } from 'react'

export const AdvocatesTableRow = ({ data }: AdvocateTableRowProps) => {
  const [showMore, setShowMore] = useState<boolean>(false)

  console.log({ showMore })
  return (
    <tr key={data.id} className='border'>
      <td key={`fn-${data.id}`}>{data.firstName}</td>
      <td key={`ln-${data.id}`}>{data.lastName}</td>
      <td key={`c-${data.id}`}>{data.city}</td>
      <td key={`d-${data.id}`}>{data.degree}</td>
      <td key={`s-${data.id}`}>
        <ul key={`sl-${data.id}`} className='text-xs list-none py-2'>
          {data.specialties.map((specialty, index) => {
            if (showMore) {
              return <li key={index}>{specialty}</li>
            } else if (index < 3) {
              return <li key={index}>{specialty}</li>
            }
          })}
          {data.specialties.length > 3 ? (
            <li
              className='mt-2 underline cursor-pointer'
              onClick={() => setShowMore(!showMore)}
            >
              {showMore ? `show less...` : `show more...`}
            </li>
          ) : (
            <></>
          )}
        </ul>
      </td>
      <td key={`exp-${data.id}`}>{data.yearsOfExperience}</td>
      <td key={`pn-${data.id}`}>{formatPhoneNumber(data.phoneNumber)}</td>
    </tr>
  )
}
