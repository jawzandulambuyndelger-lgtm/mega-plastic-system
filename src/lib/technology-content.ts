import {bi} from "./i18n.ts";

export const technologyContent = {
  hero: {
    title: bi("Технологи ба үйлдвэрлэл", "Technology & Manufacturing"),
    intro: bi("Орчин үеийн автомат тоног төхөөрөмж, үйлдвэрлэлийн нарийн технологид тулгуурлан чанартай цонх, хаалга, фасадны шийдлийг үйлдвэрлэж байна.", "We manufacture quality window, door and facade solutions using modern automated equipment and precise production technology."),
    image: "/images/heroes/technology.webp",
  },
  capacity: [
    {value:"13",unit:bi("жил","years"),label:bi("туршлага","of experience"),verification:"company-supplied"},
    {value:"4,000",unit:bi("м²","m²"),label:bi("бүрэн тоноглогдсон үйлдвэр","fully equipped factory"),verification:"requires-confirmation"},
  ],
  cnc: {
    label:bi("CNC АВТОМАТ ҮЙЛДВЭРЛЭЛ","CNC & AUTOMATED MANUFACTURING"),
    title:bi("Үйлдвэрлэлийн нарийвчлал.\nТехнологийн уялдаа.","Precision in production.\nTechnology working together."),
    graf: {
      name:"GRAF Synergy", image:"/images/factory/graf-technician.webp",
      paragraphs:[
        bi("MegaPlastic Systems нь PVC цонх, хаалганы үйлдвэрлэлдээ дэлхийн тэргүүлэх тоног төхөөрөмж үйлдвэрлэгчдийн нэг болох GRAF Synergy-ийн дэвшилтэт технологийг ашиглан, үйлдвэрлэлийн нарийвчлал, тогтвортой чанарыг ханган ажилладаг.","MegaPlastic Systems uses advanced technology from GRAF Synergy, one of the world's leading equipment manufacturers, in its PVC window and door production to ensure manufacturing precision and consistent quality."),
        bi("GRAF Synergy-ийн CNC болон автоматжуулсан үйлдвэрлэлийн шийдлүүд нь PVC хуванцар цонх, хаалга зэрэг бүтээгдэхүүний тайрах, наах, хэлбэр хэмжээ тодорхойлох болон угсралт, ашиглалтын чанарт нөлөөлөхүйц үе шатуудыг өндөр нарийвчлалтайгаар гүйцэтгэхэд зориулагдсан.","GRAF Synergy's CNC and automated production solutions are designed to carry out, with high precision, cutting, bonding, determining shapes and dimensions, and stages that influence the assembly and service quality of products such as PVC windows and doors."),
      ],
    },
    fom: {
      name:"FOM Group", image:"/images/factory/fom-fmc-340.png",
      paragraphs:[bi("FOM Group нь металл цонх, хаалга болон хөнгөн цагаан профилийн боловсруулалтад ашигладаг тоног төхөөрөмж үйлдвэрлэгч.","FOM Group manufactures equipment used for processing aluminium profiles for metal windows and doors.")],
    },
  },
  metal: {
    label:bi("МЕТАЛЛ ФАСАДНЫ ХАВТАН БОЛОВСРУУЛАЛТ","METAL FACADE PANEL PROCESSING"),
    title:bi("Хавтангаас бэлэн хийц хүртэл.","From a panel to a prepared component."),
    body:bi("MegaPlastic Systems нь металл фасадны хавтанг CNC технологиор зүсэж, нугалан, угсралтад бэлэн болгон боловсруулдаг.","MegaPlastic Systems uses CNC technology to cut and fold metal facade panels and prepare them for installation."),
    capacity:bi("Өдөрт 500 м² хүртэл","Up to 500 m² per day"),equipment:"MURATORI CNC",verification:"requires-confirmation",
    steps:[bi("Металл хавтангийн CNC зүсэлт","CNC cutting of metal panels"),bi("Нугалалт","Folding"),bi("Бэлдэц боловсруулах","Component preparation"),bi("Фасадны угсралтад бэлтгэх","Preparation for facade installation")],
  },
  brands: {
    label:bi("БРЭНД, МАТЕРИАЛ","BRANDS & MATERIALS"),
    title:bi("Зориулалт бүрт тохирсон технологи.","Technology with a defined purpose."),
    items:[
      {name:"GRAF Synergy",purpose:bi("PVC цонх, хаалганы үйлдвэрлэлийн тоног төхөөрөмж","Equipment for PVC window and door production"),logo:"/images/brands/graf-synergy.svg",dark:true},
      {name:"FOM Group",purpose:bi("Металл цонх, хаалганы профиль боловсруулах тоног төхөөрөмж","Equipment for processing profiles for metal windows and doors"),logo:"/images/brands/fom-group.png"},
      {name:"REHAU",purpose:bi("PVC хуванцар профилийн систем","PVC plastic profile systems"),logo:"/images/brands/rehau-window-solutions.svg"},
      {name:"OXY",purpose:bi("Материал","Material"),logo:undefined,verification:"material-designation-required"},
      {name:"ALURON",purpose:bi("Хөнгөн цагаан цонх, хаалга, фасадны систем","Aluminium window, door and facade systems"),logo:"/images/brands/aluron.svg"},
      {name:"ALUTECH",purpose:bi("Хөнгөн цагаан системүүд","Aluminium systems"),logo:"/images/brands/alutech.svg"},
    ],
  },
};

export const technologyVerification = ["4,000 м² үйлдвэрийн талбай", "13 жилийн туршлагын мэдээллийн шинэчлэл", "MURATORI CNC — өдөрт 500 м² хүртэлх хүчин чадал", "OXY материалын нарийвчилсан нэршил, зориулалт"];
