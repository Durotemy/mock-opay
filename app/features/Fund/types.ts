export interface fundAccountProps {
  phone: string;
  amount: string;
  account?: string;
}

export interface Props {
  showModal: boolean;
  setShowModal: React.Dispatch<React.SetStateAction<boolean>>;
  showSheet: (content: { title: string; message: string }) => void;
}
