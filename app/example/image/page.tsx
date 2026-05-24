import Image from "next/image";
//assets must be imported
import img1 from "@/app/assets/img2.jpg"

export default function Page() {
  return (
    <div>
      Mero Image Page
      <img src="https://object.pixocial.com/pixocial/dmxffni837f1xrj8pki9xgrl.jpg" />
      <Image
        src="https://object.pixocial.com/pixocial/dmxffni837f1xrj8pki9xgrl.jpg"
        alt="Mero Image"
        height={100}
        width={100}
      />
      <img src="/img1.jpg" />
      <Image src="/img1.jpg" alt="mero image" height={200} width={200} />
      <Image
        src = {img1}
        alt = "mero imported image" 
        height = {200}
        width={200}
        />
    </div>

  );
}
