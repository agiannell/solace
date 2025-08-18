'use client'

import { ChangeEvent, useEffect, useState } from 'react'
import { Advocate } from './types'
import { AdvocatesTable } from './components/table/AdvocatesTable'

export default function Home() {
  const [advocates, setAdvocates] = useState<Advocate[]>([])
  const [filteredAdvocates, setFilteredAdvocates] =
    useState<Advocate[]>(advocates)
  const [searchTerm, setSearchTerm] = useState<string>('')

  useEffect(() => {
    console.log('fetching advocates...')
    fetch('/api/advocates').then(response => {
      response.json().then(jsonResponse => {
        setAdvocates(jsonResponse.data)
        setFilteredAdvocates(jsonResponse.data)
      })
    })
  }, [])

  const onInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value.toLowerCase())

    const filteredAdvocates = advocates.filter(advocate => {
      return (
        advocate.firstName.toLowerCase().includes(searchTerm) ||
        advocate.lastName.toLowerCase().includes(searchTerm) ||
        advocate.city.toLowerCase().includes(searchTerm) ||
        advocate.degree.toLowerCase().includes(searchTerm) ||
        advocate.specialties.join('').toLowerCase().includes(searchTerm) ||
        advocate.yearsOfExperience.toString().toLowerCase().includes(searchTerm)
      )
    })

    setFilteredAdvocates(filteredAdvocates)
  }

  const onResetClick = () => {
    setSearchTerm('')
    setFilteredAdvocates(advocates)
  }

  const columnHeaders = [
    'First Name',
    'Last Name',
    'City',
    'Degree',
    'Specialties',
    'Years of Experience',
    'Phone Number'
  ]

  return (
    <main>
      <header className='w-full bg-green-900 text-white py-8 pl-4'>
        <p className=' text-2xl font-bold'>Solace Advocates</p>
      </header>
      <div className='m-6'>
        <div className='mb-6'>
          <p>Find an Advocate</p>
          <div className='h-8 mt-2'>
            <input
              value={searchTerm}
              className='border border-black w-1/3 mr-4 h-full'
              onChange={onInputChange}
              placeholder='Search'
            />
            <button
              className='bg-green-900 text-white px-4 h-full'
              onClick={onResetClick}
            >
              Reset
            </button>
          </div>
        </div>
        <AdvocatesTable
          columns={columnHeaders}
          filteredData={filteredAdvocates}
        />
      </div>
    </main>
  )
}
