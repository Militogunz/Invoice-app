import Image from "next/image";

export default function Logo(){
    return(
        <div>
            <Image
            src={'/Invoice-logo.jpg'}
            alt="=Generate Invoice"
            width={300}
            height={100}
            />
        </div>
    )
}