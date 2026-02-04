export class Allocation {
  constructor(
    public id: string,
    public consultantId: string,
    public projectId: string,
    public startDate: Date,
    public endDate: Date,
  ) {
    if (startDate >= endDate) {
      throw new Error('La fecha de inicio debe ser anterior a la de fin');
    }
  }
}