export interface transactionProps {
  senderPhone: string;
  receiverPhone: string;
  amount: string;
}

export interface phoneAmountProps {
  phone: string;
  amount: string;
  account?: string;
}
