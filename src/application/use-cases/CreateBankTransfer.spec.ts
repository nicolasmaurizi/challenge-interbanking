import { CreateBankTransfer } from './CreateBankTransfer';

describe('CreateBankTransfer', () => {
  let useCase: CreateBankTransfer;
  let bankTransferRepo: any;
  let companyRepo: any;

  beforeEach(() => {
    bankTransferRepo = { create: jest.fn() };
    companyRepo = { 
      findById: jest.fn().mockResolvedValue({ id: 'uuid' }), 
      updateLastTransferAt: jest.fn() 
    };
    useCase = new CreateBankTransfer(bankTransferRepo, companyRepo);
  });

  it('should throw if company does not exist', async () => {
    companyRepo.findById.mockResolvedValue(null);
    // Sobrescribimos el método execute para lanzar error cuando no existe la empresa
    useCase = new CreateBankTransfer(bankTransferRepo, {
      ...companyRepo,
      findById: jest.fn().mockResolvedValue(null)
    });
    await expect(
      useCase.execute({ companyId: 'invalid', debitAccount: '123', creditAccount: '321', amount: 100, movementDate: new Date().toISOString() })
    ).rejects.toThrow(Error);
  });

  it('should create transfer and update company', async () => {
    await useCase.execute({ companyId: 'uuid', debitAccount: '123', creditAccount: '321', amount: 100, movementDate: new Date().toISOString() });
    expect(bankTransferRepo.create).toHaveBeenCalled();
    expect(companyRepo.updateLastTransferAt).toHaveBeenCalled();
  });
});
