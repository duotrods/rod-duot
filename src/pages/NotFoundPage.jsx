import { Card, Label, Title, PAGE_CLASS, useBentoTheme } from "../components/bento"
import BentoNavbar from "../components/BentoNavbar"

const NotFoundPage = () => {
  const { style } = useBentoTheme()
  return (
    <div className={PAGE_CLASS} style={style}>
      <main className="mx-auto flex max-w-[2200px] flex-col gap-2 p-6">
        <BentoNavbar />
        <Card to="/" className="flex flex-col gap-4 p-8" arrowClass="bottom-[29.5px] right-[29.5px]">
          <Label>404</Label>
          <Title>PAGE NOT FOUND. TAKE ME HOME</Title>
        </Card>
      </main>
    </div>
  )
}

export default NotFoundPage
