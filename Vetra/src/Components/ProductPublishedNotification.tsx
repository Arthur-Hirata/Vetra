import Notification from "./Notification"

interface ProductPublishedNotificationProps {
    onClose: () => void
}

export default function ProductPublishedNotification({
    onClose,
}: ProductPublishedNotificationProps) {
    return (
        <Notification
            variant="sucess"
            title="Produto publicado!"
            content="Seu produto foi publicado com sucesso."
            buttonText="Fechar"
            onButtonClick={onClose}
        />
    )
}
