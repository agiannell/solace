export type Advocate = {
  id: string
  firstName: string
  lastName: string
  city: string
  degree: string
  specialties: string[]
  yearsOfExperience: number
  phoneNumber: number
  createdAt: Date
}

export type AdvocateTableProps = {
  columns: string[],
  filteredData: Advocate[]
}

export type AdvocateTableRowProps = {
  data: Advocate
}