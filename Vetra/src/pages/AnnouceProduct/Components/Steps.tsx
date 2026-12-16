interface StepsProps {
    currentStep: number;
}
const steps = [
    "Informações básicas",
    "Detalhes do produto",
    "Revisar e publicar"
];



export default function Steps({currentStep}: StepsProps){
    return (
        <div className="flex items-center justify-center w-full max-w-5xl mx-auto px-4 py-5">

            {steps.map((step, index) => {
                const stepNumber = index + 1;
                const active = currentStep >= stepNumber;

                return (
                    <div
                        key={step}
                        className="flex items-center flex-1 last:flex-none"
                    >
                        {/* Etapa */}
                        <div className="flex items-center gap-3 shrink-0">
                            <div
                                className={`w-9 h-9 rounded-full flex items-center justify-center font-semibold text-sm transition-colors
                                ${active
                                    ? "bg-green text-white"
                                    : "bg-card-accent text-text-secondary"
                                }`}
                            >
                                {stepNumber}
                            </div>

                            <span
                                className={`text-sm font-medium whitespace-nowrap
                                ${active
                                    ? "text-green"
                                    : "text-text-secondary"
                                }`}
                            >
                                {step}
                            </span>
                        </div>

                        {/* Linha entre as etapas */}
                        {index !== steps.length - 1 && (
                            <div className="flex-1 h-px bg-border mx-4 min-w-5"></div>
                        )}
                    </div>
                );
            })}

        </div>
    );
}