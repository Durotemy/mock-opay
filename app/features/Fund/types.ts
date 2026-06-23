export interface fundAccountProps {
  phone: string;
  amount: string;
  account?: string;
}

export interface Props {
  showModal: boolean;
  setShowModal: React.Dispatch<React.SetStateAction<boolean>>;
}
