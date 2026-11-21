import {
  BookSolid,
  ChatSolid,
  GlobeSolid,
  GraduationSolid,
  HeadphonesSolid,
  IdCardSolid,
  PencilBoxOutline,
  PencilBoxSolid,
  TrophySolid,
  UserPlusSolid,
} from "@/components/icons/SolidIcons";

/**
 * Página de desarrollo (/dev/iconos): galería para visualizar los iconos
 * propios del proyecto. Sirve para elegir cuáles usar en cada sección. No forma
 * parte de la navegación pública; se puede borrar cuando ya no se necesite.
 */

const solidIcons = [
  { name: "IdCardSolid", Icon: IdCardSolid },
  { name: "UserPlusSolid", Icon: UserPlusSolid },
  { name: "PencilBoxSolid", Icon: PencilBoxSolid },
  { name: "GraduationSolid", Icon: GraduationSolid },
  { name: "HeadphonesSolid", Icon: HeadphonesSolid },
  { name: "ChatSolid", Icon: ChatSolid },
  { name: "TrophySolid", Icon: TrophySolid },
  { name: "BookSolid", Icon: BookSolid },
  { name: "GlobeSolid", Icon: GlobeSolid },
];

const outlineIcons = [{ name: "PencilBoxOutline", Icon: PencilBoxOutline }];

export default function IconGalleryPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-2xl font-bold text-slate-800">Galería de iconos</h1>
      <p className="mt-2 text-sm text-slate-600">
        Iconos propios del proyecto (en <code>components/icons/SolidIcons.tsx</code>).
        Página solo para desarrollo.
      </p>

      <h2 className="mt-10 text-lg font-bold text-slate-700">Sólidos (rellenos)</h2>
      <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {solidIcons.map(({ name, Icon }) => (
          <div
            key={name}
            className="flex flex-col items-center gap-3 rounded-2xl bg-white p-6 shadow-md"
          >
            <Icon className="h-12 w-12 text-[#2a4b9b]" />
            <span className="text-xs font-medium text-slate-500">{name}</span>
          </div>
        ))}
      </div>

      <h2 className="mt-10 text-lg font-bold text-slate-700">Línea gruesa (outline)</h2>
      <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {outlineIcons.map(({ name, Icon }) => (
          <div
            key={name}
            className="flex flex-col items-center gap-3 rounded-2xl bg-white p-6 shadow-md"
          >
            <Icon className="h-12 w-12 text-[#2a4b9b]" />
            <span className="text-xs font-medium text-slate-500">{name}</span>
          </div>
        ))}
      </div>
    </main>
  );
}
