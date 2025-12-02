import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "motion/react";
import { toast } from "sonner@2.0.3";
import svgPaths from "./imports/svg-11s2rn0kwo";
import imgReflexMasterLogo from "figma:asset/6a7dab4fa10d2054a3a757761e8c1ce457f5041e.png";
import imgUserImage from "figma:asset/bc531dd46d9f41d24e0385bbd548b12e134ac20d.png";
import imgGithub from "figma:asset/569fc888da1177ebbc807bc059314454f3a0b7e7.png";
import imgInstagram from "figma:asset/c95fc507011f74ba9fd6d0bf2ac614785109419e.png";
import imgLinkedIn from "figma:asset/4f81cbf2d51f698ca709db55f7e57a30d3173758.png";
import imgSobreMiImg from "figma:asset/7cd8d3d7cb611e1e34f7ad589401331a21f5ff13.png";
import imgTechMarketImg4 from "figma:asset/51c16355add27e6e0d46fc843d16bb179dc522be.png";
import imgTechMarketImg3 from "figma:asset/0b9e1000bdaf68dbd45d5d1f2b2d0db32ba9a696.png";
import imgTechMarketImg2 from "figma:asset/3a7a2d52e8c0ee07b3a7d4f11d6451cd84b29db8.png";
import imgTechMarketImg1 from "figma:asset/ee008c9b0def40cb5c9f211b4852197e8505d87e.png";
import imgPythonLogo from "figma:asset/c32c2902656aa125ccc5e1fd4bef1bef4d409e8b.png";
import imgImage13 from "figma:asset/1a76df3f1a13f63912b58c66abb68d5558b9c5b1.png";
import imgArduinoLogo from "figma:asset/102d15ad1682858bb23384c20c8272e8ec180543.png";
import { Toaster } from "./components/ui/sonner";

function ScrollingText({ text, speed = 30, direction = "left" }: { text: string; speed?: number; direction?: "left" | "right" }) {
  const animationDirection = direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"];
  
  return (
    <motion.p
      className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic text-[48px] text-nowrap text-white whitespace-nowrap absolute left-0 top-0"
      animate={{
        x: animationDirection,
      }}
      transition={{
        x: {
          repeat: Infinity,
          repeatType: "loop",
          duration: speed,
          ease: "linear",
        },
      }}
    >
      {text}
    </motion.p>
  );
}

function ContactamePanel() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    mensaje: "",
  });

  const handleSubmit = () => {
    if (!formData.nombre || !formData.email || !formData.mensaje) {
      toast.error("Por favor completa todos los campos");
      return;
    }
    
    toast.success("¡Mensaje enviado con éxito! Me pondré en contacto pronto.");
    setFormData({ nombre: "", email: "", mensaje: "" });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="absolute bg-[#333333] h-[483px] left-[1042px] overflow-clip rounded-[20px] top-[85px] w-[679px]"
      data-name="Contactame Panel"
    >
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleSubmit}
        className="absolute h-[75px] left-[49px] top-[368px] w-[581px] cursor-pointer"
        data-name="Enviar Boton"
      >
        <div className="absolute bg-[#0092ff] inset-0 rounded-[25px] transition-all hover:bg-[#0080e0]" />
        <p className="absolute font-['Inter:Bold',sans-serif] font-bold inset-[30.67%_43.55%_30.67%_43.72%] leading-[normal] not-italic text-[24px] text-nowrap text-white whitespace-pre pointer-events-none">
          Enviar
        </p>
      </motion.button>

      <div className="absolute h-[152px] left-[49px] top-[191px] w-[581px]" data-name="Mensaje Field">
        <div className="absolute bg-[#d9d9d9] border-2 border-black border-solid inset-0 rounded-[25px]" />
        <textarea
          value={formData.mensaje}
          onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
          placeholder="Mensaje"
          className="absolute inset-[7.24%_3.61%_7.24%_3.61%] bg-transparent font-['Inter:Bold',sans-serif] font-bold text-[24px] text-black placeholder:text-[rgba(0,0,0,0.5)] outline-none resize-none"
        />
      </div>

      <div className="absolute h-[50px] left-[49px] top-[116px] w-[581px]" data-name="Email Field">
        <div className="absolute bg-[#d9d9d9] border-2 border-black border-solid inset-0 rounded-[100px]" />
        <input
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="Email"
          className="absolute inset-[20%_3.61%_20%_3.61%] bg-transparent font-['Inter:Bold',sans-serif] font-bold text-[24px] text-black placeholder:text-[rgba(0,0,0,0.5)] outline-none"
        />
      </div>

      <div className="absolute h-[50px] left-[49px] top-[41px] w-[581px]" data-name="Nombre Y Apellido Field">
        <div className="absolute bg-[#d9d9d9] border-2 border-black border-solid inset-0 rounded-[100px]" />
        <input
          type="text"
          value={formData.nombre}
          onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
          placeholder="Nombre y Apellido"
          className="absolute inset-[20%_3.61%_20%_3.61%] bg-transparent font-['Inter:Bold',sans-serif] font-bold text-[24px] text-black placeholder:text-[rgba(0,0,0,0.5)] outline-none"
        />
      </div>
    </motion.div>
  );
}

function Contactame() {
  return (
    <section
      id="contactame"
      className="absolute bg-gradient-to-b from-[#15142b] h-[654px] left-0 overflow-clip to-[#365072] to-[41.163%] top-[4690px] w-[1920px]"
      data-name="Contactame"
    >
      <ContactamePanel />
      <motion.p
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[290px] not-italic text-[32px] text-white top-[284px] w-[678px]"
      >
        Siempre estoy abierto a nuevos desafios y oportunidades para colaborar. Si tenes un proyecto en mente o simplemente queres conectar, no dudes en
        escribirme
      </motion.p>
      <motion.p
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[normal] left-[290px] not-italic text-[64px] text-white top-[183px] w-[678px]"
      >
        Contactame
      </motion.p>
    </section>
  );
}

function SobreMiFrame() {
  const repeatedText = Array(30).fill("SOBRE MI").join("     ") + "     ";

  return (
    <div className="absolute bg-[#ffd141] h-[100px] left-[192px] overflow-hidden top-[4124px] w-[1536px]" data-name="Sobre Mi Frame">
      <div className="absolute top-[21px] left-0 w-full h-[48px]">
        <ScrollingText text={repeatedText} speed={40} direction="left" />
        <ScrollingText text={repeatedText} speed={40} direction="left" />
      </div>
      <div className="absolute flex h-[100px] items-center justify-center left-[1344px] top-0 w-[192px] pointer-events-none">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <div className="bg-gradient-to-r from-[#15142b] h-[100px] to-[rgba(21,20,43,0)] w-[192px]" data-name="Sobre Mi Fade R" />
        </div>
      </div>
      <div className="absolute bg-gradient-to-r from-[#15142b] h-[100px] left-0 to-[rgba(21,20,43,0)] top-0 w-[192px] pointer-events-none" data-name="Sobre Mi Fade L" />
    </div>
  );
}

function ReflexMasterFrame() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="absolute h-[171px] left-[971px] overflow-clip top-[3930px] w-[725px]"
      data-name="Reflex Master Frame"
    >
      <div className="absolute h-[171px] left-[-32px] top-0 w-[757px]" data-name="Reflex Master Logo">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgReflexMasterLogo} />
      </div>
    </motion.div>
  );
}

function LakeSkimmerLogo() {
  return (
    <div className="absolute h-[236px] left-[471px] top-[-11px] w-[265px]" data-name="LakeSkimmer Logo">
      <div className="absolute bottom-0 left-0 right-[-0.42%] top-[-0.41%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 267 237">
          <g id="LakeSkimmer Logo">
            <path d={svgPaths.p3630fb00} fill="var(--fill-0, white)" id="Rectangle 6396" />
            <g id="Group 51">
              <g id="Vector 41">
                <path d={svgPaths.p38893100} fill="#0C50B1" />
                <path d={svgPaths.p3d6e1f00} fill="#0C50B1" />
                <path clipRule="evenodd" d={svgPaths.p20082200} fill="var(--fill-0, #116FD3)" fillRule="evenodd" />
                <path d={svgPaths.p7de4b00} fill="var(--fill-0, #116FD3)" />
                <path d={svgPaths.pd586240} fill="#116FD3" />
                <path d={svgPaths.p25b12200} fill="#1990E0" />
                <path d={svgPaths.p1407c500} fill="#2ECAF8" />
                <path d={svgPaths.p141ba800} stroke="var(--stroke-0, white)" strokeWidth="2.38393" />
              </g>
              <g id="Vector 42">
                <path d={svgPaths.p5eed810} fill="#FFFBFB" />
                <path d={svgPaths.p23a1980} fill="var(--fill-0, #FDFBFB)" />
                <path d={svgPaths.pcc18840} stroke="var(--stroke-0, #FFFCFC)" strokeWidth="2.38393" />
              </g>
              <path d={svgPaths.p3f2b3000} fill="var(--fill-0, #116FD3)" id="Vector 43" stroke="var(--stroke-0, #116FD3)" strokeWidth="2.38393" />
            </g>
            <path d={svgPaths.p32d32600} fill="var(--fill-0, #2ECAF8)" id="Vector 59" />
            <path d={svgPaths.p1eec80} fill="var(--fill-0, #1990E0)" id="Vector 58" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function LakeSkimmerFrame() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="absolute bg-gradient-to-r from-[rgba(12,80,177,0)] h-[171px] left-[171px] overflow-clip to-[#0c50b1] to-[26.546%] top-[3705px] w-[719px]"
      data-name="LakeSkimmer Frame"
    >
      <LakeSkimmerLogo />
      <div className="absolute h-[258.936px] left-[434px] top-[-19px] w-[267px]" data-name="LakeSkimmer Vectors">
        <div className="absolute bottom-[6.15%] left-[53.18%] right-0 top-[50.59%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 125 112">
            <path d={svgPaths.p36293280} fill="var(--fill-0, #116FD3)" id="Vector 57" />
          </svg>
        </div>
        <div className="absolute bottom-[40.91%] flex items-center justify-center left-0 right-[34.08%] top-0">
          <div className="flex-none h-[176px] rotate-[270deg] scale-y-[-100%] w-[153px]">
            <div className="relative size-full">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 153 176">
                <path d={svgPaths.p1f1a2f00} fill="var(--fill-0, #116FD3)" id="Vector 58" />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute inset-[39.78%_43.45%_6.15%_19.48%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 99 140">
            <path d={svgPaths.p20e02980} fill="var(--fill-0, #0C50B1)" id="Vector 55" />
          </svg>
        </div>
        <div className="absolute bottom-0 flex items-center justify-center left-[9.66%] right-[23.63%] top-[53.43%]">
          <div className="flex-none h-[168.741px] rotate-[275.563deg] scale-y-[-100%] w-[104.724px]">
            <div className="relative size-full">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 105 169">
                <path d={svgPaths.pa59ea80} fill="var(--fill-0, #0C50B1)" id="Vector 56" />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute inset-[65.46%_50.94%_26.62%_32.58%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 21">
            <path d="M0 20.5L21 0L44 20.5H0Z" fill="var(--fill-0, white)" id="Vector 60" />
          </svg>
        </div>
      </div>
    </motion.div>
  );
}

function TechMarketFrame() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="absolute h-[171px] left-[1002px] overflow-clip top-[2407px] w-[681px]"
      data-name="TechMarket Frame"
    >
      <div className="absolute left-[19px] size-[250px] top-[-49px]" data-name="Techmarket Logo">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 250 250">
          <circle cx="125" cy="125" fill="var(--fill-0, white)" id="Ellipse 60" r="125" />
        </svg>
        <div className="absolute flex inset-[77.6%_43.2%_8.6%_43%] items-center justify-center">
          <div className="flex-none scale-y-[-100%] size-[34.5px]">
            <div className="relative size-full">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 35 35">
                <circle cx="17.25" cy="17.25" id="Ellipse 54" r="13.75" stroke="var(--stroke-0, #4B3269)" strokeWidth="7" />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute flex inset-[23.4%_13.8%_62.8%_72.4%] items-center justify-center">
          <div className="flex-none scale-y-[-100%] size-[34.5px]">
            <div className="relative size-full">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 35 35">
                <circle cx="17.25" cy="17.25" id="Ellipse 54" r="13.75" stroke="var(--stroke-0, #4B3269)" strokeWidth="7" />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute inset-[30.4%_25.6%_21.6%_14.4%]">
          <div className="absolute bottom-0 left-[-2.33%] right-0 top-[-2.92%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 154 124">
              <path d={svgPaths.p2e2d1c80} id="Vector 54" stroke="var(--stroke-0, #4B3269)" strokeWidth="7" />
            </svg>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function HerramientasFrame() {
  const repeatedText = Array(30).fill("HERRAMIENTAS").join("     ") + "     ";

  return (
    <div className="absolute bg-[#ffd141] h-[100px] left-[192px] overflow-hidden top-[1081px] w-[1536px]" data-name="Herramientas Frame">
      <div className="absolute top-[21px] left-0 w-full h-[48px]">
        <ScrollingText text={repeatedText} speed={50} direction="left" />
        <ScrollingText text={repeatedText} speed={50} direction="left" />
      </div>
      <div className="absolute flex h-[100px] items-center justify-center left-[1344px] top-0 w-[192px] pointer-events-none">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <div className="bg-gradient-to-r from-[#15142b] h-[100px] to-[rgba(21,20,43,0)] w-[192px]" data-name="Herramientas Fade R" />
        </div>
      </div>
      <div className="absolute bg-gradient-to-r from-[#15142b] h-[100px] left-0 to-[rgba(21,20,43,0)] top-0 w-[192px] pointer-events-none" data-name="Herramientas Fade L" />
    </div>
  );
}

function ProyectosFrame() {
  const repeatedText = Array(30).fill("PROYECTOS").join("     ") + "     ";

  return (
    <div className="absolute bg-[#ffd141] h-[100px] left-[192px] overflow-hidden top-[2261px] w-[1536px]" data-name="Proyectos Frame">
      <div className="absolute top-[21px] left-0 w-full h-[48px]">
        <ScrollingText text={repeatedText} speed={45} direction="right" />
        <ScrollingText text={repeatedText} speed={45} direction="right" />
      </div>
      <div className="absolute flex h-[100px] items-center justify-center left-[1344px] top-0 w-[192px] pointer-events-none">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <div className="bg-gradient-to-r from-[#15142b] h-[100px] to-[rgba(21,20,43,0)] w-[192px]" data-name="Proyectos Fade R" />
        </div>
      </div>
      <div className="absolute bg-gradient-to-r from-[#15142b] h-[100px] left-0 to-[rgba(21,20,43,0)] top-0 w-[192px] pointer-events-none" data-name="Proyectos Fade L" />
    </div>
  );
}

function Component3DBoxFill() {
  return (
    <div className="absolute inset-[9.41%_54.46%_81.97%_20.7%]" data-name="3d_box_fill">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 82 81">
        <g id="3d_box_fill">
          <path d={svgPaths.p3aab2f80} fill="var(--fill-0, white)" id="Subtract" opacity="0.5" />
        </g>
      </svg>
    </div>
  );
}

function Component3DBoxFill1() {
  return (
    <div className="absolute inset-[60.47%_52.55%_30.91%_22.61%]" data-name="3d_box_fill">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 82 81">
        <g id="3d_box_fill">
          <path d={svgPaths.p3aab2f80} fill="var(--fill-0, white)" id="Subtract" opacity="0.5" />
        </g>
      </svg>
    </div>
  );
}

function Component3DBoxFill2() {
  return (
    <div className="absolute inset-[40.31%_1.91%_51.06%_73.25%]" data-name="3d_box_fill">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 82 81">
        <g id="3d_box_fill">
          <path d={svgPaths.p3aab2f80} fill="var(--fill-0, white)" id="Subtract" opacity="0.5" />
        </g>
      </svg>
    </div>
  );
}

function Component3DBoxFill3() {
  return (
    <div className="absolute bottom-0 left-[75.16%] right-0 top-[91.38%]" data-name="3d_box_fill">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 82 81">
        <g id="3d_box_fill">
          <path d={svgPaths.p3aab2f80} fill="var(--fill-0, white)" id="Subtract" opacity="0.5" />
        </g>
      </svg>
    </div>
  );
}

function LayersFill() {
  return (
    <div className="absolute inset-[2.8%_7.01%_88.47%_68.15%]" data-name="Layers_fill">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 82 82">
        <g id="Layers_fill" opacity="0.5">
          <path d={svgPaths.p3bd10700} fill="var(--fill-0, white)" id="Vector 99" />
          <path d={svgPaths.p3642a780} fill="var(--fill-0, white)" id="Subtract" />
          <path d={svgPaths.p34cbda00} fill="var(--fill-0, white)" id="Subtract_2" />
        </g>
      </svg>
    </div>
  );
}

function LayersFill1() {
  return (
    <div className="absolute inset-[53.86%_5.1%_37.4%_70.06%]" data-name="Layers_fill">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 82 82">
        <g id="Layers_fill" opacity="0.5">
          <path d={svgPaths.p3bd10700} fill="var(--fill-0, white)" id="Vector 99" />
          <path d={svgPaths.p3642a780} fill="var(--fill-0, white)" id="Subtract" />
          <path d={svgPaths.p34cbda00} fill="var(--fill-0, white)" id="Subtract_2" />
        </g>
      </svg>
    </div>
  );
}

function LayersFill2() {
  return (
    <div className="absolute inset-[32.36%_73.25%_58.9%_1.91%]" data-name="Layers_fill">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 82 82">
        <g id="Layers_fill" opacity="0.5">
          <path d={svgPaths.p3bd10700} fill="var(--fill-0, white)" id="Vector 99" />
          <path d={svgPaths.p3642a780} fill="var(--fill-0, white)" id="Subtract" />
          <path d={svgPaths.p34cbda00} fill="var(--fill-0, white)" id="Subtract_2" />
        </g>
      </svg>
    </div>
  );
}

function LayersFill3() {
  return (
    <div className="absolute inset-[83.43%_71.34%_7.84%_3.82%]" data-name="Layers_fill">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 82 82">
        <g id="Layers_fill" opacity="0.5">
          <path d={svgPaths.p3bd10700} fill="var(--fill-0, white)" id="Vector 99" />
          <path d={svgPaths.p3642a780} fill="var(--fill-0, white)" id="Subtract" />
          <path d={svgPaths.p34cbda00} fill="var(--fill-0, white)" id="Subtract_2" />
        </g>
      </svg>
    </div>
  );
}

function ColorMode() {
  return (
    <div className="absolute inset-[19.6%_8.6%_71.67%_66.56%]" data-name="Color_Mode">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 82 82">
        <g id="Color_Mode" opacity="0.5">
          <path d={svgPaths.p1142c500} id="Ellipse 55" stroke="var(--stroke-0, white)" strokeWidth="10.4847" />
          <path d={svgPaths.p1df15780} fill="var(--fill-0, white)" id="Ellipse 56" />
        </g>
      </svg>
    </div>
  );
}

function ColorMode1() {
  return (
    <div className="absolute inset-[70.66%_6.69%_20.6%_68.47%]" data-name="Color_Mode">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 82 82">
        <g id="Color_Mode" opacity="0.5">
          <path d={svgPaths.p1142c500} id="Ellipse 55" stroke="var(--stroke-0, white)" strokeWidth="10.4847" />
          <path d={svgPaths.p1df15780} fill="var(--fill-0, white)" id="Ellipse 56" />
        </g>
      </svg>
    </div>
  );
}

function ColorMode2() {
  return (
    <div className="absolute inset-[37.29%_38.85%_53.98%_36.31%]" data-name="Color_Mode">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 82 82">
        <g id="Color_Mode" opacity="0.5">
          <path d={svgPaths.p1142c500} id="Ellipse 55" stroke="var(--stroke-0, white)" strokeWidth="10.4847" />
          <path d={svgPaths.p1df15780} fill="var(--fill-0, white)" id="Ellipse 56" />
        </g>
      </svg>
    </div>
  );
}

function ColorMode3() {
  return (
    <div className="absolute inset-[88.35%_36.94%_2.91%_38.22%]" data-name="Color_Mode">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 82 82">
        <g id="Color_Mode" opacity="0.5">
          <path d={svgPaths.p1142c500} id="Ellipse 55" stroke="var(--stroke-0, white)" strokeWidth="10.4847" />
          <path d={svgPaths.p1df15780} fill="var(--fill-0, white)" id="Ellipse 56" />
        </g>
      </svg>
    </div>
  );
}

function DecoracionIzquierda() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="absolute h-[937px] left-[-1px] top-[58px] w-[329px]"
      data-name="Decoracion Izquierda"
    >
      <Component3DBoxFill />
      <Component3DBoxFill1 />
      <Component3DBoxFill2 />
      <Component3DBoxFill3 />
      <LayersFill />
      <LayersFill1 />
      <LayersFill2 />
      <LayersFill3 />
      <p className="absolute bottom-[94.4%] font-['Inter:Regular',sans-serif] font-normal leading-[1.4] left-0 not-italic opacity-50 right-[66.24%] text-[36px] text-center text-white top-0 tracking-[-0.36px]">
        UX/UI
      </p>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[51.06%_64.33%_43.34%_1.91%] leading-[1.4] not-italic opacity-50 text-[36px] text-center text-white tracking-[-0.36px]">
        UX/UI
      </p>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[24.41%_39.49%_69.99%_27.07%] leading-[1.4] not-italic opacity-50 text-[36px] text-center text-white tracking-[-0.36px]">
        UX/UI
      </p>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[75.48%_37.58%_18.92%_28.98%] leading-[1.4] not-italic opacity-50 text-[36px] text-center text-white tracking-[-0.36px]">
        UX/UI
      </p>
      <ColorMode />
      <ColorMode1 />
      <ColorMode2 />
      <ColorMode3 />
    </motion.div>
  );
}

function Inicio() {
  const scrollToContact = () => {
    const element = document.getElementById("contactame");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="inicio" className="absolute bg-[#365072] bottom-[4263px] h-[980px] left-0 overflow-clip w-[1920px]" data-name="Inicio">
      <div className="absolute h-[937px] left-[1592px] top-[58px] w-[329px]" data-name="Decoracion Derecha">
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="absolute inset-[9.41%_54.46%_81.97%_20.7%]" data-name="3d_box_fill">
            <div className="absolute inset-[14.41%_20.83%_15.71%_20.83%]" data-name="Subtract">
              <div className="absolute inset-0" style={{ "--fill-0": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 55">
                  <path d={svgPaths.pe8a1a00} fill="var(--fill-0, white)" id="Subtract" opacity="0.5" />
                </svg>
              </div>
            </div>
          </div>
          <div className="absolute inset-[60.47%_52.55%_30.91%_22.61%]" data-name="3d_box_fill">
            <div className="absolute inset-[14.41%_20.83%_15.71%_20.83%]" data-name="Subtract">
              <div className="absolute inset-0" style={{ "--fill-0": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 55">
                  <path d={svgPaths.pe8a1a00} fill="var(--fill-0, white)" id="Subtract" opacity="0.5" />
                </svg>
              </div>
            </div>
          </div>
          <div className="absolute inset-[40.31%_1.91%_51.06%_73.25%]" data-name="3d_box_fill">
            <div className="absolute inset-[14.41%_20.83%_15.71%_20.83%]" data-name="Subtract">
              <div className="absolute inset-0" style={{ "--fill-0": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 55">
                  <path d={svgPaths.pe8a1a00} fill="var(--fill-0, white)" id="Subtract" opacity="0.5" />
                </svg>
              </div>
            </div>
          </div>
          <div className="absolute bottom-0 left-[75.16%] right-0 top-[91.38%]" data-name="3d_box_fill">
            <div className="absolute inset-[14.41%_20.83%_15.71%_20.83%]" data-name="Subtract">
              <div className="absolute inset-0" style={{ "--fill-0": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 55">
                  <path d={svgPaths.pe8a1a00} fill="var(--fill-0, white)" id="Subtract" opacity="0.5" />
                </svg>
              </div>
            </div>
          </div>
          <div className="absolute inset-[2.8%_7.01%_88.47%_68.15%] opacity-50" data-name="Layers_fill">
            <div className="absolute inset-[12.5%_16.67%_54.17%_16.67%]">
              <div className="absolute inset-[2.27%_5.93%]" style={{ "--fill-0": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 49 27">
                  <path d={svgPaths.p2b90bf80} fill="var(--fill-0, white)" id="Vector 99" />
                </svg>
              </div>
            </div>
            <div className="absolute inset-[43.71%_19.24%_33.82%_19.24%]" data-name="Subtract">
              <div className="absolute inset-0" style={{ "--fill-0": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 49 19">
                  <path d={svgPaths.p18268200} fill="var(--fill-0, white)" id="Subtract" />
                </svg>
              </div>
            </div>
            <div className="absolute inset-[64.54%_19.24%_12.99%_19.24%]" data-name="Subtract">
              <div className="absolute inset-0" style={{ "--fill-0": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 49 19">
                  <path d={svgPaths.p26b2c500} fill="var(--fill-0, white)" id="Subtract" />
                </svg>
              </div>
            </div>
          </div>
          <div className="absolute inset-[53.86%_5.1%_37.4%_70.06%] opacity-50" data-name="Layers_fill">
            <div className="absolute inset-[12.5%_16.67%_54.17%_16.67%]">
              <div className="absolute inset-[2.27%_5.93%]" style={{ "--fill-0": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 49 27">
                  <path d={svgPaths.p2b90bf80} fill="var(--fill-0, white)" id="Vector 99" />
                </svg>
              </div>
            </div>
            <div className="absolute inset-[43.71%_19.24%_33.82%_19.24%]" data-name="Subtract">
              <div className="absolute inset-0" style={{ "--fill-0": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 49 19">
                  <path d={svgPaths.p18268200} fill="var(--fill-0, white)" id="Subtract" />
                </svg>
              </div>
            </div>
            <div className="absolute inset-[64.54%_19.24%_12.99%_19.24%]" data-name="Subtract">
              <div className="absolute inset-0" style={{ "--fill-0": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 49 19">
                  <path d={svgPaths.p26b2c500} fill="var(--fill-0, white)" id="Subtract" />
                </svg>
              </div>
            </div>
          </div>
          <div className="absolute inset-[32.36%_73.25%_58.9%_1.91%] opacity-50" data-name="Layers_fill">
            <div className="absolute inset-[12.5%_16.67%_54.17%_16.67%]">
              <div className="absolute inset-[2.27%_5.93%]" style={{ "--fill-0": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 49 27">
                  <path d={svgPaths.p2b90bf80} fill="var(--fill-0, white)" id="Vector 99" />
                </svg>
              </div>
            </div>
            <div className="absolute inset-[43.71%_19.24%_33.82%_19.24%]" data-name="Subtract">
              <div className="absolute inset-0" style={{ "--fill-0": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 49 19">
                  <path d={svgPaths.p18268200} fill="var(--fill-0, white)" id="Subtract" />
                </svg>
              </div>
            </div>
            <div className="absolute inset-[64.54%_19.24%_12.99%_19.24%]" data-name="Subtract">
              <div className="absolute inset-0" style={{ "--fill-0": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 49 19">
                  <path d={svgPaths.p26b2c500} fill="var(--fill-0, white)" id="Subtract" />
                </svg>
              </div>
            </div>
          </div>
          <div className="absolute inset-[83.43%_71.34%_7.84%_3.82%] opacity-50" data-name="Layers_fill">
            <div className="absolute inset-[12.5%_16.67%_54.17%_16.67%]">
              <div className="absolute inset-[2.27%_5.93%]" style={{ "--fill-0": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 49 27">
                  <path d={svgPaths.p2b90bf80} fill="var(--fill-0, white)" id="Vector 99" />
                </svg>
              </div>
            </div>
            <div className="absolute inset-[43.71%_19.24%_33.82%_19.24%]" data-name="Subtract">
              <div className="absolute inset-0" style={{ "--fill-0": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 49 19">
                  <path d={svgPaths.p18268200} fill="var(--fill-0, white)" id="Subtract" />
                </svg>
              </div>
            </div>
            <div className="absolute inset-[64.54%_19.24%_12.99%_19.24%]" data-name="Subtract">
              <div className="absolute inset-0" style={{ "--fill-0": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 49 19">
                  <path d={svgPaths.p26b2c500} fill="var(--fill-0, white)" id="Subtract" />
                </svg>
              </div>
            </div>
          </div>
          <p className="absolute bottom-[94.4%] font-['Inter:Regular',sans-serif] font-normal leading-[1.4] left-0 not-italic opacity-50 right-[66.24%] text-[36px] text-center text-white top-0 tracking-[-0.36px]">
            UX/UI
          </p>
          <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[51.06%_64.33%_43.34%_1.91%] leading-[1.4] not-italic opacity-50 text-[36px] text-center text-white tracking-[-0.36px]">
            UX/UI
          </p>
          <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[24.41%_39.49%_69.99%_27.07%] leading-[1.4] not-italic opacity-50 text-[36px] text-center text-white tracking-[-0.36px]">
            UX/UI
          </p>
          <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[75.48%_37.58%_18.92%_28.98%] leading-[1.4] not-italic opacity-50 text-[36px] text-center text-white tracking-[-0.36px]">
            UX/UI
          </p>
          <div className="absolute inset-[19.6%_8.6%_71.67%_66.56%] opacity-50" data-name="Color_Mode">
            <div className="absolute inset-[16.67%]">
              <div className="absolute inset-[-19.22%_-19.24%]" style={{ "--stroke-0": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 76 76">
                  <path d={svgPaths.p12546000} id="Ellipse 55" stroke="var(--stroke-0, white)" strokeWidth="10.4847" />
                </svg>
              </div>
            </div>
            <div className="absolute inset-[12.5%]">
              <div className="absolute bottom-[14.64%] left-0 right-[14.64%] top-0" style={{ "--fill-0": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 53 53">
                  <path d={svgPaths.p280e9400} fill="var(--fill-0, white)" id="Ellipse 56" />
                </svg>
              </div>
            </div>
          </div>
          <div className="absolute inset-[70.66%_6.69%_20.6%_68.47%] opacity-50" data-name="Color_Mode">
            <div className="absolute inset-[16.67%]">
              <div className="absolute inset-[-19.22%_-19.24%]" style={{ "--stroke-0": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 76 76">
                  <path d={svgPaths.p12546000} id="Ellipse 55" stroke="var(--stroke-0, white)" strokeWidth="10.4847" />
                </svg>
              </div>
            </div>
            <div className="absolute inset-[12.5%]">
              <div className="absolute bottom-[14.64%] left-0 right-[14.64%] top-0" style={{ "--fill-0": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 53 53">
                  <path d={svgPaths.p280e9400} fill="var(--fill-0, white)" id="Ellipse 56" />
                </svg>
              </div>
            </div>
          </div>
          <div className="absolute inset-[37.29%_38.85%_53.98%_36.31%] opacity-50" data-name="Color_Mode">
            <div className="absolute inset-[16.67%]">
              <div className="absolute inset-[-19.22%_-19.24%]" style={{ "--stroke-0": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 76 76">
                  <path d={svgPaths.p12546000} id="Ellipse 55" stroke="var(--stroke-0, white)" strokeWidth="10.4847" />
                </svg>
              </div>
            </div>
            <div className="absolute inset-[12.5%]">
              <div className="absolute bottom-[14.64%] left-0 right-[14.64%] top-0" style={{ "--fill-0": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 53 53">
                  <path d={svgPaths.p280e9400} fill="var(--fill-0, white)" id="Ellipse 56" />
                </svg>
              </div>
            </div>
          </div>
          <div className="absolute inset-[88.35%_36.94%_2.91%_38.22%] opacity-50" data-name="Color_Mode">
            <div className="absolute inset-[16.67%]">
              <div className="absolute inset-[-19.22%_-19.24%]" style={{ "--stroke-0": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 76 76">
                  <path d={svgPaths.p12546000} id="Ellipse 55" stroke="var(--stroke-0, white)" strokeWidth="10.4847" />
                </svg>
              </div>
            </div>
            <div className="absolute inset-[12.5%]">
              <div className="absolute bottom-[14.64%] left-0 right-[14.64%] top-0" style={{ "--fill-0": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 53 53">
                  <path d={svgPaths.p280e9400} fill="var(--fill-0, white)" id="Ellipse 56" />
                </svg>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      <DecoracionIzquierda />
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="absolute h-[832px] left-[903px] top-[149px] w-[648px]"
        data-name="User Image"
      >
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute bg-[#d9d9d9] inset-0" />
          <div className="absolute inset-0 overflow-hidden">
            <img alt="" className="absolute h-[124.06%] left-[-9.4%] max-w-none top-[-22.52%] w-[119.44%]" src={imgUserImage} />
          </div>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="absolute font-['Inter:Bold',sans-serif] font-bold h-[122px] leading-[normal] left-[940px] not-italic text-[48px] text-white top-[783px] w-[330px]"
      >
        <p className="mb-0">{`Manuel Pebe `}</p>
        <p>Pueyrredón</p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="absolute h-[41px] left-[661px] top-[859px] w-[42px] cursor-pointer hover:scale-110 transition-transform"
        data-name="Github"
      >
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgGithub} />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="absolute left-[607px] size-[40px] top-[859px] cursor-pointer hover:scale-110 transition-transform"
        data-name="Instagram"
      >
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgInstagram} />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="absolute left-[551px] size-[41px] top-[859px] cursor-pointer hover:scale-110 transition-transform"
        data-name="LinkedIN"
      >
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgLinkedIn} />
      </motion.div>
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={scrollToContact}
        className="absolute h-[41px] left-[342px] top-[859px] w-[196px] cursor-pointer"
        data-name="Botom Conactame"
      >
        <p className="absolute font-['Inter:Bold',sans-serif] font-bold inset-[12.82%_8.56%_12.82%_9.09%] leading-[normal] not-italic text-[24px] text-white pointer-events-none">
          Contactame
        </p>
        <div className="absolute border border-[#b3b3b3] border-solid inset-0 rounded-[100px] pointer-events-none" />
      </motion.button>
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="absolute font-['Inter:Regular',sans-serif] font-normal h-[311px] leading-[0] left-[342px] not-italic text-[24px] text-white top-[520px] w-[477px]"
      >
        <p className="leading-[normal] mb-0">Mi experiencia escolar me permite abarcar proyectos fisicos y digitales en una gran amplitud de areas.</p>
        <p className="leading-[normal] mb-0">&nbsp;</p>
        <p className="leading-[normal] mb-0">&nbsp;</p>
        <p className="leading-[normal] mb-0">
          <span className="font-['Inter:Bold',sans-serif] font-bold">{`Educacion: `}</span>
          <span className="font-['Inter:Regular',sans-serif] font-normal">Ort Belgrano</span>
        </p>
        <p className="leading-[normal] mb-0">&nbsp;</p>
        <p className="leading-[normal] mb-0">&nbsp;</p>
        <p className="leading-[normal]">
          <span className="font-['Inter:Bold',sans-serif] font-bold">{`Idiomas: `}</span>
          <span className="font-['Inter:Regular',sans-serif] font-normal">Español e Ingles (fluido)</span>
        </p>
      </motion.div>
      <motion.p
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="absolute font-['Inter:Bold',sans-serif] font-bold h-[93px] leading-[normal] left-[342px] not-italic text-[36px] text-white top-[400px] w-[525px]"
      >
        Estudiante en hardware y diseño grafico (UX/UI)
      </motion.p>
      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotate: 330 }}
        animate={{ opacity: 1, scale: 1, rotate: 341.488 }}
        transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
        className="absolute flex h-[198.017px] items-center justify-center left-[434.18px] top-[146.14px] w-[272.141px]"
        style={{ "--transform-inner-width": "244.46875", "--transform-inner-height": "126.953125" } as React.CSSProperties}
      >
        <div className="flex-none rotate-[341.488deg]">
          <p className="font-['Caveat:Bold',sans-serif] font-bold h-[126.962px] leading-[normal] relative text-[96px] text-white w-[244.48px]">¡HOLA!</p>
        </div>
      </motion.div>
    </section>
  );
}

function Menu() {
  const scrollToSection = (sectionId: string, offset: number = 0) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition + offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="absolute contents font-['Inter:Medium',sans-serif] font-medium leading-[normal] left-[572px] not-italic text-[24px] text-nowrap text-white top-[35px] whitespace-pre" data-name="Menu">
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => scrollToSection("contactame")}
        className="absolute left-[1206px] top-[35px] cursor-pointer bg-transparent border-none text-white transition-all hover:text-[#ffd141]"
      >
        Contactame
      </motion.button>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => scrollToSection("sobre-mi", -100)}
        className="absolute left-[1054px] top-[35px] cursor-pointer bg-transparent border-none text-white transition-all hover:text-[#ffd141]"
      >
        Sobre Mi
      </motion.button>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => scrollToSection("proyectos", -100)}
        className="absolute left-[888px] top-[35px] cursor-pointer bg-transparent border-none text-white transition-all hover:text-[#ffd141]"
      >
        Proyectos
      </motion.button>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => scrollToSection("herramientas", -100)}
        className="absolute left-[683px] top-[35px] cursor-pointer bg-transparent border-none text-white transition-all hover:text-[#ffd141]"
      >
        Herramientas
      </motion.button>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => scrollToSection("inicio")}
        className="absolute left-[572px] top-[35px] cursor-pointer bg-transparent border-none text-white transition-all hover:text-[#ffd141]"
      >
        Inicio
      </motion.button>
    </div>
  );
}

function BarraSuperior() {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 50) {
        setIsVisible(true);
      } else if (currentScrollY < lastScrollY) {
        // Scrolling up
        setIsVisible(true);
      } else {
        // Scrolling down
        setIsVisible(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{ y: isVisible ? 0 : -100 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="fixed h-[100px] left-0 overflow-clip top-0 w-[1920px] bg-[rgba(21,20,43,0.95)] backdrop-blur-sm z-50 shadow-lg"
      data-name="Barra Superior"
    >
      <Menu />
    </motion.div>
  );
}

export default function App() {
  return (
    <div className="bg-[#15142b] relative w-[1920px] h-[5344px]" data-name="Final">
      <Toaster richColors position="top-center" />
      <Contactame />
      <SobreMiFrame />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="absolute font-['Inter:Regular',sans-serif] font-normal h-[389px] leading-[normal] left-[883px] not-italic text-[24px] text-white top-[4259px] w-[623px]"
        id="sobre-mi"
      >
        <p className="mb-0">Soy Manuel Pebe Pueyrredón, pero me dicen Pebe.</p>
        <p className="mb-0">&nbsp;</p>
        <p className="mb-0">Me interesan la electronica fisica, las matematicas, diseño grafico y algoritmos. Voy a estudiar ciencias de datos.</p>
        <p className="mb-0">&nbsp;</p>
        <p className="mb-0">
          Estudie en la Escuela Tecnica Ort Belgrano, y segui la especialidad de Tecnologia, Informatica y Telecomunicaciones, la experiencia escolar que
          acumule me permitio desarrollar mis intereses.
        </p>
        <p className="mb-0">&nbsp;</p>
        <p>Desde los 6 años consumo contenido en ingles, y pase el examen de Cambridge C2 Proficiency con nota A.</p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="absolute h-[464px] left-[371px] top-[4224px] w-[422px]"
        data-name="Sobre Mi Img"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[287.72%] left-[-64.89%] max-w-none top-[-37.72%] w-[238.8%]" src={imgSobreMiImg} />
        </div>
      </motion.div>
      <div className="absolute flex h-[171px] items-center justify-center left-[855px] top-[3930px] w-[843px]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <div className="h-[171px] relative w-[843px]" data-name="Reflex Master Vector">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 843 171">
              <path d={svgPaths.p1d0d6680} fill="url(#paint0_linear_1_473)" id="Reflex Master Vector" />
              <defs>
                <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_473" x1="0" x2="843" y1="85.5" y2="85.5">
                  <stop stopColor="#2276A5" stopOpacity="0" />
                  <stop offset="0.222113" stopColor="#2276A5" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
      <ReflexMasterFrame />
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[normal] left-[371px] not-italic text-[0px] text-white top-[3915px] w-[485px]"
      >
        <p className="mb-0 text-[48px]">Reflex Master</p>
        <p className="mb-0 text-[36px]">&nbsp;</p>
        <p className="mb-0 text-[24px]">Juego de destreza y reaccion</p>
        <p className="mb-0 text-[24px]">&nbsp;</p>
        <p className="text-[36px]">ROL: Hardware</p>
      </motion.div>
      <div className="absolute h-[171px] left-[163px] top-[3705px] w-[845px]" data-name="LakeSkimmer Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 845 171">
          <path d={svgPaths.p27bae00} fill="url(#paint0_linear_1_446)" id="LakeSkimmer Vector" />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_446" x1="0" x2="845" y1="85.5" y2="85.5">
              <stop stopColor="#0B50B1" stopOpacity="0" />
              <stop offset="0.54534" stopColor="#2ECAF8" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <LakeSkimmerFrame />
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[normal] left-[1506px] not-italic text-[0px] text-right text-white top-[3690px] translate-x-[-100%] w-[501px]"
      >
        <p className="mb-0 text-[48px]">LakeSkimmer</p>
        <p className="mb-0 text-[36px]">&nbsp;</p>
        <p className="mb-0 text-[24px]">Dispositivo de limpieza autonomo</p>
        <p className="mb-0 text-[24px]">&nbsp;</p>
        <p className="text-[36px]">ROL: Hardware</p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="absolute h-[525px] left-[166px] pointer-events-none top-[3104px] w-[842px]"
        data-name="TechMarket Img4"
      >
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover size-full" src={imgTechMarketImg4} />
        <div aria-hidden="true" className="absolute border-[3px] border-[rgba(0,0,0,0.5)] border-solid inset-0" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="absolute h-[323px] left-[858px] pointer-events-none top-[3267px] w-[843px]"
        data-name="TechMarket Img3"
      >
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover size-full" src={imgTechMarketImg3} />
        <div aria-hidden="true" className="absolute border-[3px] border-[rgba(0,0,0,0.5)] border-solid inset-0" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="absolute h-[358px] left-[856px] pointer-events-none top-[2865px] w-[845px]"
        data-name="TechMarket Img2"
      >
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover size-full" src={imgTechMarketImg2} />
        <div aria-hidden="true" className="absolute border-[3px] border-[rgba(0,0,0,0.5)] border-solid inset-0" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="absolute h-[421px] left-[163px] pointer-events-none top-[2645px] w-[842px]"
        data-name="TechMarket Img1"
      >
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover size-full" src={imgTechMarketImg1} />
        <div aria-hidden="true" className="absolute border-[3px] border-[rgba(0,0,0,0.5)] border-solid inset-0" />
      </motion.div>
      <div className="absolute bg-gradient-to-r from-[rgba(21,20,43,0)] h-[172px] left-[1516px] to-[#15142b] top-[3929px] w-[182px]" data-name="Rectangle 6400" />
      <div className="absolute flex h-[171px] items-center justify-center left-[882px] top-[2407px] w-[843px]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <div className="h-[171px] relative w-[843px]" data-name="TexhMarket Vector">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 843 171">
              <path d={svgPaths.p1d0d6680} fill="url(#paint0_linear_1_454)" id="TexhMarket Vector" />
              <defs>
                <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_454" x1="0" x2="843" y1="85.5" y2="85.5">
                  <stop stopColor="#4B3269" stopOpacity="0" />
                  <stop offset="0.222113" stopColor="#4B3269" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
      <TechMarketFrame />
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[normal] left-[398px] not-italic text-[0px] text-white top-[2392px] w-[485px]"
        id="proyectos"
      >
        <p className="mb-0 text-[48px]">TechmarketBA</p>
        <p className="mb-0 text-[36px]">&nbsp;</p>
        <p className="mb-0 text-[24px]">Marketplace digital refurbished</p>
        <p className="mb-0 text-[24px]">&nbsp;</p>
        <p className="text-[36px]">ROL: UX/UI</p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="absolute bg-[#376f9e] h-[360px] left-[384px] top-[1901px] w-[1152px]"
        data-name="Rectangulo Python"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="absolute h-[299px] left-[551px] top-[1931px] w-[300px]"
        data-name="Python Logo"
      >
        <img alt="" className="block max-w-none size-full" height="299" src={imgPythonLogo} width="300" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="absolute font-['Inter:Bold',sans-serif] font-bold h-[275px] leading-[normal] left-[1385px] not-italic text-[0px] text-right text-white top-[1946px] translate-x-[-100%] w-[501px]"
      >
        <p className="mb-0 text-[48px]">Python</p>
        <p className="mb-0 text-[36px]">&nbsp;</p>
        <p className="mb-0 text-[36px]">Especializado en:</p>
        <p className="mb-0 text-[36px]">Desarrollo web</p>
        <p className="mb-0 text-[36px]">&nbsp;</p>
        <p className="text-[36px]">1 año de experiencia</p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="absolute bg-gradient-to-r from-[#333333] h-[360px] left-[384px] to-[#333333] top-[1541px] w-[1152px]"
        data-name="Rectangulo Figma"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="absolute left-[1078px] size-[300px] top-[1567px]"
        data-name="Figma Logo"
      >
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 300 300">
          <circle cx="150" cy="150" fill="var(--fill-0, white)" id="Ellipse 2" r="150" />
        </svg>
        <div className="absolute aspect-[1365/2048] left-[23.67%] right-[23.67%] top-[31px]" data-name="image 13">
          <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage13} />
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[normal] left-[551px] not-italic text-[0px] text-white top-[1587px] w-[501px]"
      >
        <p className="mb-0 text-[48px]">Figma</p>
        <p className="mb-0 text-[36px]">&nbsp;</p>
        <p className="mb-0 text-[36px]">{`Especializado en: `}</p>
        <p className="mb-0 text-[36px]">Web design</p>
        <p className="mb-0 text-[36px]">&nbsp;</p>
        <p className="text-[36px]">2 años de experiencia</p>
      </motion.div>
      <motion.div
        id="herramientas"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="absolute bg-[#00979c] h-[360px] left-[384px] top-[1181px] w-[1152px]"
        data-name="Rectangulo Arduino"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="absolute left-[551px] size-[300px] top-[1211px]"
        data-name="Arduino Logo"
      >
        <img alt="" className="block max-w-none size-full" height="300" src={imgArduinoLogo} width="300" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[normal] left-[1385px] not-italic text-[0px] text-right text-white top-[1223px] translate-x-[-100%] w-[501px]"
      >
        <p className="mb-0 text-[48px]">Arduino IDE</p>
        <p className="mb-0 text-[36px]">&nbsp;</p>
        <p className="mb-0 text-[36px]">Especializado en:</p>
        <p className="mb-0 text-[36px]">Motores y circuitos</p>
        <p className="mb-0 text-[36px]">&nbsp;</p>
        <p className="text-[36px]">3 años de experiencia</p>
      </motion.div>
      <HerramientasFrame />
      <ProyectosFrame />
      <Inicio />
      <BarraSuperior />
    </div>
  );
}
