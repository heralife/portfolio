// Figma MCP(get_design_context)가 만든 코드. 타입 표기 제거, 로고 교체, 그림 경로만 바꿈
import './main.css'
const files = import.meta.glob('./assets/*', { eager: true, query: '?url', import: 'default' });
const imgIconInfoCircleLine = files['./assets/440e25dce151509e.svg'];
const imgIconArrowFullDown = files['./assets/dce87468e2a9ce5d.svg'];
const imgProperty1Down = files['./assets/4ba1ff87392319e1.svg'];
const imgProperty1Up = files['./assets/1911155fbd5092e4.svg'];
const imgPhotoThomas = files['./assets/229162db1e4d760c.png'];
const imgPhotoThomas1 = files['./assets/148bb8fa63e3d725.png'];
const imgPhotoThomas2 = files['./assets/dd38c314f58722eb.png'];
const imgPhotoThomas3 = files['./assets/2f3e8fe34d636f2f.png'];
const imgPhotoThomas4 = files['./assets/5fffcc8e9348b705.png'];
const imgPhotoThomas5 = files['./assets/1be824ae9b424be0.png'];
const imgPhotoThomas6 = files['./assets/8e4cda24523cba48.png'];
const imgPhotoThomas7 = files['./assets/3ab86420c0beb281.png'];
const imgPhotoThomas8 = files['./assets/25ca5fb48355d7c9.png'];
const imgPhotoThomas9 = files['./assets/faa3c20a0ebe40ba.png'];
const imgPhoto = files['./assets/03434f316602fcba.png'];
const imgRectangle2370 = files['./assets/5ecb987e6e91b04f.webp'];
const imgRectangle2371 = files['./assets/720d4f9a11f4fb3a.webp'];
const imgRectangle2372 = files['./assets/2353e79ede42705d.webp'];
const imgRectangle2373 = files['./assets/40157f28a3cf6e3f.webp'];
const imgRectangle2374 = files['./assets/aeff1fd30197be3c.webp'];
const imgRectangle2375 = files['./assets/886aaae442740be0.webp'];
const imgIconChevronRight = files['./assets/8af9c597920cd88c.svg'];
const imgIconChevronRight1 = files['./assets/925ae4cc8cd2ad0e.svg'];
const imgLeaderboardArrow = files['./assets/2b6f6507a5cad369.svg'];
const imgLeaderboardArrow1 = files['./assets/14368b48a3fda0c6.svg'];
const imgIconDownload = files['./assets/1d9dc546cf8097b1.svg'];
const imgVector = files['./assets/6308f90148aad949.svg'];
const imgIconPeople = files['./assets/7eca967935d5930b.svg'];
const imgIconQuiz = files['./assets/0a2b46224ce70eb9.svg'];
const imgGroup = files['./assets/ed010daaf2203386.svg'];
const imgIconSettings = files['./assets/010683bc90ce5d48.svg'];
const imgIconAssignments = files['./assets/313c57212faa842e.svg'];
const imgLine20 = files['./assets/90c5edd606b1df56.svg'];
const imgGraph = files['./assets/6b0c505cb512e60a.svg'];
const imgBounds = files['./assets/97cb93385913cba7.svg'];
const imgIconArrowFullDown1 = files['./assets/5fe296b880a55a07.svg'];
const imgBounds1 = files['./assets/ae3997e76c5eb0fd.svg'];
const imgBounds2 = files['./assets/085977155e59654a.svg'];
const imgGraph1 = files['./assets/64d1df6ac691fe13.svg'];
const imgRectangle188 = files['./assets/f7abc60bbfbe4333.svg'];
const imgRectangle189 = files['./assets/1dde34711581e52f.svg'];
const imgRectangle190 = files['./assets/35c7f82df6f751b1.svg'];
const imgRectangle191 = files['./assets/b0f7409b4dfc3b5c.svg'];
const imgRectangle192 = files['./assets/e51ddf24bff66504.svg'];
const imgRectangle193 = files['./assets/af214a17149634fd.svg'];
const imgRectangle194 = files['./assets/f1fe64430ee97454.svg'];
const imgRectangle195 = files['./assets/79c1c52b858ec6ff.svg'];
const imgRectangle196 = files['./assets/c575c4068da140a6.svg'];
const imgRectangle197 = files['./assets/611e4f3e6c182f14.svg'];
const imgRectangle198 = files['./assets/cac80b050fb0b093.svg'];
const imgRectangle199 = files['./assets/0be91ee36a165f33.svg'];
const imgRectangle200 = files['./assets/b18189304f5916eb.svg'];
const imgRectangle201 = files['./assets/82009278786818bf.svg'];
const imgRectangle202 = files['./assets/5cd99269b7729251.svg'];
const imgRectangle203 = files['./assets/4dffacc2971a8e58.svg'];
const imgRectangle204 = files['./assets/d058d9e3beae68c5.svg'];
const imgRectangle205 = files['./assets/0010985a8824385d.svg'];
const imgRectangle206 = files['./assets/1347ff115f3ca960.svg'];
const imgRectangle207 = files['./assets/0cd37e1f57ae0e26.svg'];
const imgRectangle208 = files['./assets/0a838e4353e15921.svg'];
const imgRectangle209 = files['./assets/99a586a651c8d053.svg'];
const imgRectangle187 = files['./assets/d50df11d7fd1e9f2.svg'];
const imgRectangle186 = files['./assets/71c120d266daca94.svg'];
const imgLine23 = files['./assets/8d42178c164a3c3e.svg'];
const imgIcons = files['./assets/0fadf1a18328d72e.svg'];
function IconInfoCircleLine({ className }) {
  return <div className={className || "relative size-[16px]"}>
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconInfoCircleLine} />
    </div>;
}
function IconArrowFullDown({ className }) {
  return <div className={className || "relative size-[24px]"}>
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconArrowFullDown} />
    </div>;
}
function Logo({ className }) {
  return <div className={className || "h-[17px] relative w-[138px]"}>
      <span className="text-[20px] font-bold tracking-[4px] text-[#1b59f8]">NOVA</span>
    </div>;
}
function LeaderboardArrow({ className, property1 = "Down" }) {
  const isUp = property1 === "Up";
  return <div className={className || "relative size-[12px]"} id={isUp ? "node-1_19" : "node-1_17"}>
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={isUp ? imgProperty1Up : imgProperty1Down} />
    </div>;
}
export default function Main() {
  return <div className="bg-[#f9f9f9] overflow-clip relative rounded-[30px] shadow-[0px_0px_50px_0px_#0000001a] size-full">
      <div className="absolute content-stretch flex flex-col items-start left-[3208px] top-[558px]">
        <div className="h-[68px] overflow-clip relative shrink-0 w-[1120px]">
          <div className="absolute bg-white inset-0" />
          <p className="[word-break:break-word] absolute font-['Roboto:Medium'] font-medium leading-[26px] left-[1.79%] right-[83.93%] text-[#696974] text-[16px] top-[calc(50%-13px)] tracking-[0.1px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
            West Coast Managers
          </p>
          <p className="[word-break:break-word] absolute font-['Roboto:Regular'] font-normal leading-[26px] left-[80.45%] right-[16.88%] text-[#696974] text-[16px] top-[calc(50%-13px)] tracking-[0.1px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
            66%
          </p>
          <p className="[word-break:break-word] absolute font-['Roboto:Regular'] font-normal leading-[26px] left-[32.41%] right-[65.89%] text-[#696974] text-[16px] top-[calc(50%-13px)] tracking-[0.1px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
            45
          </p>
          <p className="[word-break:break-word] absolute font-['Roboto:Regular'] font-normal leading-[26px] left-[50.89%] right-[46.43%] text-[#696974] text-[16px] top-[calc(50%-13px)] tracking-[0.1px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
            74%
          </p>
        </div>
      </div>
      <div className="absolute bg-[#0000001a] inset-[8.86%_50px_91.05%_280px]" />
      <div className="absolute contents left-[280px] top-[845px]">
        <div className="absolute border border-[#eff0f6] border-solid h-[797px] left-[843px] overflow-clip rounded-[20px] top-[845px] w-[556px]">
          <div className="absolute bg-white inset-[-1px_-1px_calc(-1%-1.02px)_-1px] rounded-[20px]" />
          <div className="absolute content-stretch flex flex-col items-start left-[-1px] top-[67px]">
            <div className="h-[66px] overflow-clip relative shrink-0 w-[320px]">
              <div className="absolute inset-[0_-28.13%_0_0]" />
              <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[4px] items-start left-[24px] not-italic top-[15px]">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[18px] relative shrink-0 text-[14px] text-black w-[220px]">
                  Houston Facility
                </p>
                <p className="font-['Inter:Medium'] font-medium leading-[normal] relative shrink-0 text-[#808080] text-[12px] whitespace-nowrap">
                  52 Points / User - 97% Correct
                </p>
              </div>
            </div>
            <div className="h-[66px] overflow-clip relative shrink-0 w-[320px]">
              <div className="absolute inset-[0_-28.13%_0_0]" />
              <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[4px] items-start left-[24px] not-italic top-[15px]">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[18px] relative shrink-0 text-[14px] text-black w-[220px]">
                  Test Group
                </p>
                <p className="font-['Inter:Medium'] font-medium leading-[normal] relative shrink-0 text-[#808080] text-[12px] whitespace-nowrap">
                  52 Points / User - 95% Correct
                </p>
              </div>
            </div>
            <div className="h-[66px] overflow-clip relative shrink-0 w-[320px]">
              <div className="absolute inset-[0_-28.13%_0_0]" />
              <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[4px] items-start left-[24px] not-italic top-[15px]">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[18px] relative shrink-0 text-[14px] text-black w-[220px]">
                  Sales Leadership
                </p>
                <p className="font-['Inter:Medium'] font-medium leading-[normal] relative shrink-0 text-[#808080] text-[12px] whitespace-pre">{`52 Points / User -  87% Correct`}</p>
              </div>
            </div>
            <div className="h-[66px] overflow-clip relative shrink-0 w-[320px]">
              <div className="absolute inset-[0_-28.13%_0_0]" />
              <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[4px] items-start left-[24px] not-italic text-black top-[15px]">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[18px] relative shrink-0 text-[14px] w-[220px]">
                  Northeast Region
                </p>
                <p className="font-['Inter:Medium'] font-medium leading-[normal] relative shrink-0 text-[12px] whitespace-nowrap">
                  52 Points / User
                </p>
              </div>
            </div>
            <div className="h-[66px] overflow-clip relative shrink-0 w-[320px]">
              <div className="absolute inset-[0_-28.13%_0_0]" />
              <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[4px] items-start left-[24px] not-italic text-black top-[15px]">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[18px] relative shrink-0 text-[14px] w-[220px]">
                  Southeast Region
                </p>
                <p className="font-['Inter:Medium'] font-medium leading-[normal] relative shrink-0 text-[12px] whitespace-nowrap">
                  52 Points / User
                </p>
              </div>
            </div>
            <div className="h-[66px] overflow-clip relative shrink-0 w-[320px]">
              <div className="absolute inset-[0_-28.13%_0_0]" />
              <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[4px] items-start left-[24px] not-italic text-black top-[15px]">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[18px] relative shrink-0 text-[14px] w-[220px]">
                  District Managers
                </p>
                <p className="font-['Inter:Medium'] font-medium leading-[normal] relative shrink-0 text-[12px] whitespace-nowrap">
                  52 Points / User
                </p>
              </div>
            </div>
            <div className="h-[66px] overflow-clip relative shrink-0 w-[320px]">
              <div className="absolute inset-[0_-28.13%_0_0]" />
              <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[4px] items-start left-[24px] not-italic text-black top-[15px]">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[18px] relative shrink-0 text-[14px] w-[220px]">
                  Senior Managers
                </p>
                <p className="font-['Inter:Medium'] font-medium leading-[normal] relative shrink-0 text-[12px] whitespace-nowrap">
                  52 Points / User
                </p>
              </div>
            </div>
            <div className="h-[66px] overflow-clip relative shrink-0 w-[320px]">
              <div className="absolute inset-[0_-28.13%_0_0]" />
              <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[4px] items-start left-[24px] not-italic text-black top-[15px]">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[18px] relative shrink-0 text-[14px] w-[220px]">
                  New Hires
                </p>
                <p className="font-['Inter:Medium'] font-medium leading-[normal] relative shrink-0 text-[12px] whitespace-nowrap">
                  52 Points / User
                </p>
              </div>
            </div>
            <div className="h-[66px] overflow-clip relative shrink-0 w-[320px]">
              <div className="absolute inset-[0_-28.13%_0_0]" />
              <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[4px] items-start left-[24px] not-italic text-black top-[15px]">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[18px] relative shrink-0 text-[14px] w-[220px]">
                  Southwest Region
                </p>
                <p className="font-['Inter:Medium'] font-medium leading-[normal] relative shrink-0 text-[12px] whitespace-nowrap">
                  52 Points / User
                </p>
              </div>
            </div>
            <div className="h-[66px] overflow-clip relative shrink-0 w-[320px]">
              <div className="absolute inset-[0_-28.13%_0_0]" />
              <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[4px] items-start left-[24px] not-italic text-black top-[15px]">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[18px] relative shrink-0 text-[14px] w-[220px]">
                  Northwest Region
                </p>
                <p className="font-['Inter:Medium'] font-medium leading-[normal] relative shrink-0 text-[12px] whitespace-nowrap">
                  52 Points / User
                </p>
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[18px] left-[calc(4.58%-0.91px)] not-italic right-[calc(54.17%+0.08px)] text-[#00000080] text-[14px] top-[calc(50%-374.5px)]">
            Groups Leaderboard
          </p>
          <div className="absolute bg-[#0000001a] inset-[calc(91.34%+0.83px)_-1px_calc(8.53%-0.83px)_-1px]" />
          <div className="absolute contents left-[calc(34.31%-0.31px)] right-[calc(34.96%-0.3px)] top-[752px]">
            <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[18px] left-[34.31%] not-italic right-[39.61%] text-[#1b59f8] text-[14px] top-[calc(50%+355.5px)]">
              View full leaderboard
            </p>
            <div className="absolute inset-[94.48%_34.96%_3.01%_61.59%]">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconChevronRight} />
            </div>
          </div>
          <div className="absolute contents inset-[calc(11.29%-0.77px)_calc(8.33%-0.83px)_calc(86.41%+0.73px)_calc(78.62%+0.57px)]">
            <LeaderboardArrow className="absolute inset-[11.88%_8.33%_86.74%_89.49%]" property1="Up" />
            <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold inset-[11.29%_12.68%_86.41%_78.62%] leading-[20px] not-italic text-[#151e23] text-[16px] text-right tracking-[-0.2px]">
              1
            </p>
          </div>
          <div className="absolute contents inset-[calc(19.57%-0.61px)_calc(8.33%-0.83px)_calc(78.13%+0.56px)_calc(78.62%+0.57px)]">
            <LeaderboardArrow className="absolute inset-[20.16%_8.33%_78.46%_89.49%]" />
            <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold inset-[19.57%_12.68%_78.13%_78.62%] leading-[20px] not-italic text-[#151e23] text-[16px] text-right tracking-[-0.2px]">
              2
            </p>
          </div>
          <div className="absolute contents inset-[calc(27.85%-0.44px)_calc(8.33%-0.83px)_calc(69.85%+0.4px)_calc(78.62%+0.57px)]">
            <LeaderboardArrow className="absolute inset-[28.44%_8.33%_70.18%_89.49%]" property1="Up" />
            <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold inset-[27.85%_12.68%_69.85%_78.62%] leading-[20px] not-italic text-[#151e23] text-[16px] text-right tracking-[-0.2px]">
              3
            </p>
          </div>
          <div className="absolute contents inset-[calc(36.14%-0.28px)_calc(8.33%-0.83px)_calc(61.56%+0.23px)_calc(78.62%+0.57px)]">
            <LeaderboardArrow className="absolute inset-[36.72%_8.33%_61.9%_89.49%]" property1="Up" />
            <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold inset-[36.14%_12.68%_61.56%_78.62%] leading-[20px] not-italic text-[#151e23] text-[16px] text-right tracking-[-0.2px]">
              4
            </p>
          </div>
          <div className="absolute contents inset-[calc(44.42%-0.11px)_calc(8.33%-0.83px)_calc(53.28%+0.07px)_calc(78.62%+0.57px)]">
            <LeaderboardArrow className="absolute inset-[45%_8.33%_53.62%_89.49%]" />
            <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold inset-[44.42%_12.68%_53.28%_78.62%] leading-[20px] not-italic text-[#151e23] text-[16px] text-right tracking-[-0.2px]">
              5
            </p>
          </div>
          <div className="absolute contents inset-[calc(52.7%+0.05px)_calc(8.33%-0.83px)_calc(45%-0.1px)_calc(78.62%+0.57px)]">
            <LeaderboardArrow className="absolute inset-[53.28%_8.33%_45.34%_89.49%]" property1="Up" />
            <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold inset-[52.7%_12.68%_45%_78.62%] leading-[20px] not-italic text-[#151e23] text-[16px] text-right tracking-[-0.2px]">
              6
            </p>
          </div>
          <div className="absolute contents inset-[calc(60.98%+0.22px)_calc(8.33%-0.83px)_calc(36.72%-0.27px)_calc(78.62%+0.57px)]">
            <LeaderboardArrow className="absolute inset-[61.56%_8.33%_37.06%_89.49%]" />
            <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold inset-[60.98%_12.68%_36.72%_78.62%] leading-[20px] not-italic text-[#151e23] text-[16px] text-right tracking-[-0.2px]">
              7
            </p>
          </div>
          <div className="absolute contents inset-[calc(69.26%+0.39px)_calc(8.33%-0.83px)_calc(28.44%-0.43px)_calc(78.62%+0.57px)]">
            <LeaderboardArrow className="absolute inset-[69.85%_8.33%_28.77%_89.49%]" property1="Up" />
            <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold inset-[69.26%_12.68%_28.44%_78.62%] leading-[20px] not-italic text-[#151e23] text-[16px] text-right tracking-[-0.2px]">
              8
            </p>
          </div>
          <div className="absolute contents inset-[calc(77.54%+0.55px)_calc(8.33%-0.83px)_calc(20.16%-0.6px)_calc(78.62%+0.57px)]">
            <LeaderboardArrow className="absolute inset-[78.13%_8.33%_20.49%_89.49%]" />
            <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold inset-[77.54%_12.68%_20.16%_78.62%] leading-[20px] not-italic text-[#151e23] text-[16px] text-right tracking-[-0.2px]">
              9
            </p>
          </div>
          <div className="absolute contents inset-[calc(85.82%+0.72px)_calc(8.33%-0.83px)_calc(11.88%-0.76px)_calc(78.62%+0.57px)]">
            <LeaderboardArrow className="absolute inset-[86.41%_8.33%_12.21%_89.49%]" property1="Up" />
            <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold inset-[85.82%_12.68%_11.88%_78.62%] leading-[20px] not-italic text-[#151e23] text-[16px] text-right tracking-[-0.2px]">
              10
            </p>
          </div>
        </div>
        <div className="absolute bg-white border border-[#eff0f6] border-solid inset-[72.72%_43.06%_-42%_19.65%] rounded-[20px]" />
        <div className="absolute inset-[78.57%_58.33%_15.75%_19.44%] overflow-clip">
          <div className="absolute inset-[0_-28.13%_0_0]" />
          <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[4px] items-start left-[78px] not-italic top-[15px] whitespace-nowrap">
            <p className="font-['Inter:Semi_Bold'] font-semibold leading-[18px] relative shrink-0 text-[14px] text-black">
              Jesse Thomas
            </p>
            <p className="font-['Inter:Medium'] font-medium leading-[normal] relative shrink-0 text-[#00000080] text-[12px]">
              637 Points - 98% Correct
            </p>
          </div>
          <div className="absolute left-[24px] size-[42px] top-[12px]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" height="42" src={imgPhotoThomas} width="42" />
          </div>
        </div>
        <div className="absolute inset-[84.25%_58.33%_10.07%_19.44%] overflow-clip">
          <div className="absolute inset-[0_-28.13%_0_0]" />
          <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[4px] items-start left-[78px] not-italic top-[15px] whitespace-nowrap">
            <p className="font-['Inter:Semi_Bold'] font-semibold leading-[18px] relative shrink-0 text-[14px] text-black">
              Thisal Mathiyazhagan
            </p>
            <p className="font-['Inter:Medium'] font-medium leading-[normal] relative shrink-0 text-[#00000080] text-[12px]">{`637 Points - 89% Correct `}</p>
          </div>
          <div className="absolute left-[24px] size-[42px] top-[12px]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" height="42" src={imgPhotoThomas1} width="42" />
          </div>
        </div>
        <div className="absolute inset-[89.93%_58.33%_4.39%_19.44%] overflow-clip">
          <div className="absolute inset-[0_-28.13%_0_0]" />
          <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[4px] items-start left-[78px] not-italic top-[15px] whitespace-nowrap">
            <p className="font-['Inter:Semi_Bold'] font-semibold leading-[18px] relative shrink-0 text-[14px] text-black">
              Helen Chuang
            </p>
            <p className="font-['Inter:Medium'] font-medium leading-[normal] relative shrink-0 text-[#00000080] text-[12px]">
              637 Points - 88% Correct
            </p>
          </div>
          <div className="absolute left-[24px] size-[42px] top-[12px]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" height="42" src={imgPhotoThomas2} width="42" />
          </div>
        </div>
        <div className="absolute inset-[95.61%_58.33%_-1.29%_19.44%] overflow-clip">
          <div className="absolute inset-[0_-28.13%_0_0]" />
          <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[4px] items-start left-[78px] not-italic text-black top-[15px] whitespace-nowrap">
            <p className="font-['Inter:Semi_Bold'] font-semibold leading-[18px] relative shrink-0 text-[14px]">
              Lura Silverman
            </p>
            <p className="font-['Inter:Medium'] font-medium leading-[normal] relative shrink-0 text-[12px]">
              637 Points
            </p>
          </div>
          <div className="absolute left-[24px] size-[42px] top-[12px]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" height="42" src={imgPhotoThomas3} width="42" />
          </div>
        </div>
        <div className="absolute inset-[101.29%_58.33%_-6.97%_19.44%] overflow-clip">
          <div className="absolute inset-[0_-28.13%_0_0]" />
          <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[4px] items-start left-[78px] not-italic text-black top-[15px] whitespace-nowrap">
            <p className="font-['Inter:Semi_Bold'] font-semibold leading-[18px] relative shrink-0 text-[14px]">
              Winifred Groton
            </p>
            <p className="font-['Inter:Medium'] font-medium leading-[normal] relative shrink-0 text-[12px]">
              637 Points
            </p>
          </div>
          <div className="absolute left-[24px] size-[42px] top-[12px]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" height="42" src={imgPhotoThomas4} width="42" />
          </div>
        </div>
        <div className="absolute inset-[106.97%_58.33%_-12.65%_19.44%] overflow-clip">
          <div className="absolute inset-[0_-28.13%_0_0]" />
          <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[4px] items-start left-[78px] not-italic text-black top-[15px] whitespace-nowrap">
            <p className="font-['Inter:Semi_Bold'] font-semibold leading-[18px] relative shrink-0 text-[14px]">
              Ken Alba
            </p>
            <p className="font-['Inter:Medium'] font-medium leading-[normal] relative shrink-0 text-[12px]">
              637 Points
            </p>
          </div>
          <div className="absolute left-[24px] size-[42px] top-[12px]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" height="42" src={imgPhotoThomas5} width="42" />
          </div>
        </div>
        <div className="absolute inset-[112.65%_58.33%_-18.33%_19.44%] overflow-clip">
          <div className="absolute inset-[0_-28.13%_0_0]" />
          <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[4px] items-start left-[78px] not-italic text-black top-[15px] whitespace-nowrap">
            <p className="font-['Inter:Semi_Bold'] font-semibold leading-[18px] relative shrink-0 text-[14px]">
              Alice LeBeau
            </p>
            <p className="font-['Inter:Medium'] font-medium leading-[normal] relative shrink-0 text-[12px]">
              637 Points
            </p>
          </div>
          <div className="absolute left-[24px] size-[42px] top-[12px]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" height="42" src={imgPhotoThomas6} width="42" />
          </div>
        </div>
        <div className="absolute inset-[118.33%_58.33%_-24.01%_19.44%] overflow-clip">
          <div className="absolute inset-[0_-28.13%_0_0]" />
          <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[4px] items-start left-[78px] not-italic text-black top-[15px] whitespace-nowrap">
            <p className="font-['Inter:Semi_Bold'] font-semibold leading-[18px] relative shrink-0 text-[14px]">
              Adrian Lu
            </p>
            <p className="font-['Inter:Medium'] font-medium leading-[normal] relative shrink-0 text-[12px]">
              637 Points
            </p>
          </div>
          <div className="absolute left-[24px] size-[42px] top-[12px]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" height="42" src={imgPhotoThomas7} width="42" />
          </div>
        </div>
        <div className="absolute inset-[124.01%_58.33%_-29.69%_19.44%] overflow-clip">
          <div className="absolute inset-[0_-28.13%_0_0]" />
          <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[4px] items-start left-[78px] not-italic text-black top-[15px] whitespace-nowrap">
            <p className="font-['Inter:Semi_Bold'] font-semibold leading-[18px] relative shrink-0 text-[14px]">
              Evelyn Hamilton
            </p>
            <p className="font-['Inter:Medium'] font-medium leading-[normal] relative shrink-0 text-[12px]">
              637 Points
            </p>
          </div>
          <div className="absolute left-[24px] size-[42px] top-[12px]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" height="42" src={imgPhotoThomas8} width="42" />
          </div>
        </div>
        <div className="absolute inset-[129.69%_58.33%_-35.37%_19.44%] overflow-clip">
          <div className="absolute inset-[0_-28.13%_0_0]" />
          <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[4px] items-start left-[78px] not-italic text-black top-[15px] whitespace-nowrap">
            <p className="font-['Inter:Semi_Bold'] font-semibold leading-[18px] relative shrink-0 text-[14px]">
              Rosa Fiddlebrook
            </p>
            <p className="font-['Inter:Medium'] font-medium leading-[normal] relative shrink-0 text-[12px]">
              637 Points
            </p>
          </div>
          <div className="absolute left-[24px] size-[42px] top-[12px]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" height="42" src={imgPhotoThomas9} width="42" />
          </div>
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[18px] left-[309px] not-italic text-[#00000080] text-[14px] top-[869px] w-[137px]">
          User Leaderboard
        </p>
        <div className="absolute bg-[#0000001a] bottom-[-412px] h-px left-[19.44%] right-[43.33%]" />
        <div className="absolute bottom-[-457px] contents left-[32.36%] right-[56.1%]">
          <p className="[word-break:break-word] absolute bottom-[-438px] font-['Inter:Semi_Bold'] font-semibold leading-[18px] left-[32.36%] not-italic right-[57.64%] text-[#1b59f8] text-[14px] translate-y-full">
            View full leaderboard
          </p>
          <div className="absolute bottom-[-457px] h-[20px] left-[42.31%] right-[56.1%]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconChevronRight1} />
          </div>
        </div>
        <div className="absolute contents inset-[80.55%_45.42%_17.87%_49.58%]">
          <div className="absolute inset-[80.95%_45.42%_18.1%_53.75%]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeaderboardArrow} />
          </div>
          <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold inset-[80.55%_47.08%_17.87%_49.58%] leading-[20px] not-italic text-[#151e23] text-[16px] text-right tracking-[-0.2px]">
            1
          </p>
        </div>
        <div className="absolute contents inset-[86.23%_45.42%_12.19%_49.58%]">
          <div className="absolute inset-[86.63%_45.42%_12.42%_53.75%]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeaderboardArrow1} />
          </div>
          <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold inset-[86.23%_47.08%_12.19%_49.58%] leading-[20px] not-italic text-[#151e23] text-[16px] text-right tracking-[-0.2px]">
            2
          </p>
        </div>
        <div className="absolute contents inset-[91.91%_45.42%_6.51%_49.58%]">
          <div className="absolute inset-[92.31%_45.42%_6.74%_53.75%]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeaderboardArrow} />
          </div>
          <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold inset-[91.91%_47.08%_6.51%_49.58%] leading-[20px] not-italic text-[#151e23] text-[16px] text-right tracking-[-0.2px]">
            3
          </p>
        </div>
        <div className="absolute contents inset-[97.59%_45.42%_0.83%_49.58%]">
          <div className="absolute inset-[97.99%_45.42%_1.06%_53.75%]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeaderboardArrow} />
          </div>
          <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold inset-[97.59%_47.08%_0.83%_49.58%] leading-[20px] not-italic text-[#151e23] text-[16px] text-right tracking-[-0.2px]">
            4
          </p>
        </div>
        <div className="absolute contents inset-[103.27%_45.42%_-4.85%_49.58%]">
          <div className="absolute inset-[103.67%_45.42%_-4.62%_53.75%]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeaderboardArrow1} />
          </div>
          <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold inset-[103.27%_47.08%_-4.85%_49.58%] leading-[20px] not-italic text-[#151e23] text-[16px] text-right tracking-[-0.2px]">
            5
          </p>
        </div>
        <div className="absolute contents inset-[108.95%_45.42%_-10.53%_49.58%]">
          <div className="absolute inset-[109.35%_45.42%_-10.3%_53.75%]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeaderboardArrow} />
          </div>
          <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold inset-[108.95%_47.08%_-10.53%_49.58%] leading-[20px] not-italic text-[#151e23] text-[16px] text-right tracking-[-0.2px]">
            6
          </p>
        </div>
        <div className="absolute contents inset-[114.63%_45.42%_-16.21%_49.58%]">
          <div className="absolute inset-[115.03%_45.42%_-15.98%_53.75%]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeaderboardArrow1} />
          </div>
          <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold inset-[114.63%_47.08%_-16.21%_49.58%] leading-[20px] not-italic text-[#151e23] text-[16px] text-right tracking-[-0.2px]">
            7
          </p>
        </div>
        <div className="absolute contents inset-[120.31%_45.42%_-21.89%_49.58%]">
          <div className="absolute inset-[120.71%_45.42%_-21.66%_53.75%]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeaderboardArrow} />
          </div>
          <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold inset-[120.31%_47.08%_-21.89%_49.58%] leading-[20px] not-italic text-[#151e23] text-[16px] text-right tracking-[-0.2px]">
            8
          </p>
        </div>
        <div className="absolute contents inset-[125.99%_45.42%_-27.57%_49.58%]">
          <div className="absolute inset-[126.39%_45.42%_-27.34%_53.75%]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeaderboardArrow1} />
          </div>
          <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold inset-[125.99%_47.08%_-27.57%_49.58%] leading-[20px] not-italic text-[#151e23] text-[16px] text-right tracking-[-0.2px]">
            9
          </p>
        </div>
        <div className="absolute contents inset-[131.67%_45.42%_-33.25%_49.58%]">
          <div className="absolute inset-[132.07%_45.42%_-33.02%_53.75%]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeaderboardArrow} />
          </div>
          <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold inset-[131.67%_47.08%_-33.25%_49.58%] leading-[20px] not-italic text-[#151e23] text-[16px] text-right tracking-[-0.2px]">
            10
          </p>
        </div>
      </div>
      <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[280px] top-[calc(50%-529.5px)]">
        <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[24px] text-black whitespace-nowrap">
          Reports
        </p>
      </div>
      <div className="absolute contents left-[1229px] top-[43px]">
        <div className="absolute inset-[3.7%_8.68%_94.41%_89.79%]">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconDownload} />
        </div>
        <div className="-translate-x-full -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] left-[1385.56px] not-italic text-[#4d4d4d] text-[14px] text-right top-[calc(50%-528px)] w-[156.556px]">
          <p className="leading-[18px]">{`Download `}</p>
        </div>
      </div>
      <div className="absolute drop-shadow-[0px_5px_10px_#0000000d] h-[1162px] left-0 top-0 w-[230px]">
        <div className="absolute bg-white border border-[#eff0f6] border-solid inset-[0_-6.96%_0_0] overflow-clip rounded-[20px]">
          <div className="absolute content-stretch flex flex-col gap-[40px] items-start left-[-1px] top-[-1px] w-[230px]">
            <div className="content-stretch flex flex-col h-[70px] items-start justify-center px-[20px] py-[24px] relative shrink-0 w-[250px]" />
          </div>
          <div className="absolute inset-[calc(10.33%-0.79px)_calc(73.92%+0.48px)_calc(88.68%+0.77px)_calc(17.57%-0.65px)]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector} />
          </div>
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold inset-[31.71%_54.78%_66.57%_18.26%] leading-[20px] not-italic text-[#00000080] text-[16px] tracking-[-0.2px] whitespace-nowrap">
          Support
        </p>
        <div className="absolute bg-[#1b59f81a] inset-[8.86%_4.35%_87.18%_11.74%] rounded-[10px]" />
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium inset-[10.11%_43.48%_88.43%_33.91%] leading-[normal] not-italic text-[#1b59f8] text-[14px] tracking-[-0.154px] whitespace-nowrap">
          Reports
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium inset-[19.97%_46.09%_78.57%_33.91%] leading-[normal] not-italic text-[#4d4d4d] text-[14px] tracking-[-0.154px] whitespace-nowrap">
          People
        </p>
        <div className="absolute inset-[19.45%_71.53%_78.49%_17.13%]">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconPeople} />
        </div>
        <div className="[word-break:break-word] absolute flex flex-col font-['Inter:Medium'] font-medium inset-[15.06%_45.65%_83.48%_33.91%] justify-center leading-[0] not-italic text-[#000000b3] text-[14px] tracking-[-0.154px] whitespace-nowrap">
          <p className="leading-[normal]">Library</p>
        </div>
        <div className="absolute inset-[14.72%_73.04%_83.22%_16.52%]">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconQuiz} />
        </div>
        <div className="[word-break:break-word] absolute flex flex-col font-['Inter:Medium'] font-medium inset-[24.87%_39.57%_73.67%_33.91%] justify-center leading-[0] not-italic text-[#000000b3] text-[14px] tracking-[-0.154px] whitespace-nowrap">
          <p className="leading-[normal]">Activities</p>
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium inset-[36.19%_32.61%_62.35%_33.91%] leading-[normal] not-italic text-[#000000b3] text-[14px] tracking-[-0.154px] whitespace-nowrap">
          Get Started
        </p>
        <div className="absolute inset-[35.89%_73.04%_62.05%_16.52%] overflow-clip">
          <div className="absolute contents inset-[12.5%_20.83%_8.33%_20.82%]">
            <div className="absolute inset-[12.5%_20.83%_8.33%_20.82%]">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup} />
            </div>
          </div>
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium inset-[41.09%_42.17%_57.44%_33.91%] leading-[normal] not-italic text-[#000000b3] text-[14px] tracking-[-0.154px] whitespace-nowrap">
          Settings
        </p>
        <div className="absolute inset-[40.79%_73.04%_57.14%_16.52%]">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconSettings} />
        </div>
        <div className="absolute inset-[24.53%_71.53%_73.41%_17.13%]">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconAssignments} />
        </div>
        <div className="absolute inset-[87.35%_0_12.65%_8.7%]">
          <div className="absolute inset-[-1px_0_0_0]">
            <img alt="" className="block max-w-none size-full" src={imgLine20} />
          </div>
        </div>
        <div className="absolute inset-[90.02%_68.7%_7.06%_16.52%] rounded-[24px]" />
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal inset-[95.27%_14.78%_3.44%_17.39%] leading-[normal] not-italic text-[#00000080] text-[12px] whitespace-nowrap">
          samwheeler@example.com
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold inset-[93.72%_43.48%_4.73%_17.39%] leading-[18px] not-italic text-[14px] text-black whitespace-nowrap">
          Sam Wheeler
        </p>
      </div>
      <div className="absolute inset-[90.02%_95%_7.06%_2.64%] rounded-[24px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[24px] size-full" src={imgPhoto} />
      </div>
      <Logo className="absolute inset-[3.7%_87.78%_94.84%_2.64%]" />
      <div className="absolute contents left-[283px] top-[202px]">
        <div className="absolute bottom-[749.7px] content-stretch flex h-[16.578px] items-center left-[350.66px] w-[217.682px]">
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#000000b3] text-[14px] tracking-[-0.154px] w-[148px]">{`Out of 43 `}</p>
        </div>
        <div className="absolute contents left-[283px] top-[371.6px]">
          <div className="absolute bg-white border border-[#eff0f6] border-solid inset-[31.98%_68.46%_54.91%_19.65%] rounded-[20px]" />
          <div className="absolute bg-white border border-[#eff0f6] border-solid inset-[31.98%_55.78%_54.91%_32.34%] rounded-[20px]" />
          <div className="absolute bg-white border border-[#eff0f6] border-solid inset-[31.98%_43.13%_54.91%_44.99%] rounded-[20px]" />
          <div className="absolute h-[106.56px] left-[293.68px] top-[394.97px] w-[141.192px]">
            <div className="[word-break:break-word] absolute flex flex-col font-['Inter:Bold'] font-bold inset-[33.33%_55.82%_41.23%_5.11%] justify-center leading-[0] not-italic text-[24px] text-black">
              <p className="leading-[normal]">64%</p>
            </div>
            <div className="absolute bottom-[80.32%] left-0 top-[-4.77%] w-[130px]" />
          </div>
          <div className="absolute h-[106.56px] left-[476.22px] top-[394.97px] w-[141.192px]">
            <div className="[word-break:break-word] absolute flex flex-col font-['Inter:Bold'] font-bold inset-[33.28%_50.54%_40.83%_4.76%] justify-center leading-[0] not-italic text-[24px] text-black">
              <p className="leading-[normal]">86%</p>
            </div>
            <div className="absolute bottom-[89.39%] content-stretch flex items-start left-[7px] top-[-5.35%]">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#000000b3] text-[14px] tracking-[-0.154px] whitespace-nowrap">
                Current Knowledge
              </p>
            </div>
            <div className="absolute inset-[69.48%_-2.05%_-0.82%_4.81%]">
              <div className="absolute inset-[-2.99%_-0.73%_0_-0.73%]">
                <img alt="" className="block max-w-none size-full" src={imgGraph} />
              </div>
            </div>
          </div>
          <div className="absolute h-[106.56px] left-[658.76px] top-[394.97px] w-[141.192px]">
            <div className="[word-break:break-word] absolute flex flex-col font-['Inter:Bold'] font-bold inset-[33.28%_39.55%_40.83%_4.75%] justify-center leading-[0] not-italic text-[24px] text-black">
              <p className="leading-[normal]">+34%</p>
            </div>
            <div className="absolute bottom-[89.39%] content-stretch flex items-start left-[7px] top-[-5.35%]">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#000000b3] text-[14px] tracking-[-0.154px] whitespace-nowrap">
                Knowledge Gain
              </p>
            </div>
            <div className="absolute inset-[69.48%_-1.33%_-0.82%_4.09%]">
              <div className="absolute inset-[-2.99%_-0.73%_0_-0.73%]">
                <img alt="" className="block max-w-none size-full" src={imgGraph} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute contents left-[283px] top-[202px]">
          <div className="absolute bg-white border border-[#eff0f6] border-solid inset-[17.38%_68.46%_69.5%_19.65%] rounded-[20px]" />
          <div className="absolute bg-white border border-[#eff0f6] border-solid inset-[17.38%_55.78%_69.5%_32.34%] rounded-[20px]" />
          <div className="absolute bg-white border border-[#eff0f6] border-solid inset-[17.38%_43.13%_69.5%_44.99%] rounded-[20px]" />
          <div className="absolute h-[106.56px] left-[293.68px] top-[225.37px] w-[141.192px]">
            <div className="[word-break:break-word] absolute flex flex-col font-['Inter:Bold'] font-bold inset-[34.38%_36.03%_40.29%_5.18%] justify-center leading-[0] not-italic text-[0px] text-black">
              <p>
                <span className="leading-[normal] text-[24px]">27</span>
                <span className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[22px] not-italic text-[#00000080] text-[17px]">/80</span>
              </p>
            </div>
            <div className="absolute bottom-[88.59%] content-stretch flex items-start left-[6.32px] top-[-4.55%]">
              <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#000000b3] text-[14px] tracking-[-0.154px] whitespace-nowrap">
                <p className="leading-[normal]">Active Users</p>
              </div>
            </div>
          </div>
          <div className="absolute h-[106.56px] left-[476.22px] top-[225.37px] w-[141.192px]">
            <div className="[word-break:break-word] absolute flex flex-col font-['Inter:Bold'] font-bold inset-[34.38%_35.41%_39.73%_4.76%] justify-center leading-[0] not-italic text-[24px] text-black">
              <p className="leading-[normal]">3,298</p>
            </div>
            <div className="absolute bottom-[91.9%] content-stretch flex items-start left-[6.78px] top-[-7.85%]">
              <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#000000b3] text-[14px] tracking-[-0.154px] whitespace-nowrap">
                <p className="leading-[normal]">Questions Answered</p>
              </div>
            </div>
          </div>
          <div className="absolute h-[106.56px] left-[658.76px] top-[225.37px] w-[141.192px]">
            <div className="[word-break:break-word] absolute flex flex-col font-['Inter:Bold'] font-bold inset-[34.38%_16.86%_39.73%_4.75%] justify-center leading-[0] not-italic text-[24px] text-black">
              <p className="leading-[normal]">2m 34s</p>
            </div>
            <div className="absolute bottom-[91.9%] content-stretch flex items-start left-[6.24px] top-[-7.85%]">
              <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#000000b3] text-[14px] tracking-[-0.154px] whitespace-nowrap">
                <p className="leading-[normal]">Av. Session Length</p>
              </div>
            </div>
          </div>
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium h-[23.209px] leading-[normal] left-[300px] not-italic text-[#000000b3] text-[14px] top-[389.51px] tracking-[-0.154px] w-[191.207px]">
          Starting Knowledge
        </p>
      </div>
      <div className="absolute contents left-[283px] top-[132px]">
        <div className="absolute contents left-[283px] top-[132px]">
          <div className="absolute inset-[11.36%_54.97%_84.42%_19.65%]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBounds} />
          </div>
          <div className="absolute content-stretch flex h-[32.667px] items-center left-[297.99px] rounded-[20px] top-[141px] w-[173.338px]">
            <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[0px] text-black tracking-[-0.3px] whitespace-nowrap">
              <p className="text-[16px]">
                <span className="leading-[20px] text-[#000000b3]">{`Timeframe: `}</span>
                <span className="leading-[20px] text-black">All-time</span>
              </p>
            </div>
            <div className="relative shrink-0 size-[24px]">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconArrowFullDown1} />
            </div>
          </div>
        </div>
        <div className="absolute contents left-[45.71%] right-[28.91%] top-[132px]">
          <div className="absolute inset-[11.36%_28.91%_84.42%_45.71%]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBounds1} />
          </div>
          <div className="-translate-y-1/2 absolute contents left-[46.98%] right-[32.93%] top-[calc(50%-424.03px)]">
            <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Inter:Medium'] font-medium h-[29.944px] justify-center leading-[0] left-[46.98%] not-italic right-[32.93%] text-[#000000b3] text-[0px] top-[calc(50%-424.03px)] tracking-[-0.3px]">
              <p className="text-[16px]">
                <span className="leading-[20px]">People</span>
                <span className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic tracking-[-0.3px]">{`: `}</span>
                <span className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic text-black tracking-[-0.3px]">All</span>
              </p>
            </div>
          </div>
        </div>
        <div className="absolute contents left-[1033.58px] top-[132px]">
          <IconArrowFullDown className="absolute h-[32.667px] left-[1344.1px] top-[140.17px] w-[41.174px]" />
          <div className="absolute contents left-[71.78%] right-[2.85%] top-[132px]">
            <div className="absolute inset-[11.36%_2.85%_84.42%_71.78%]">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBounds2} />
            </div>
            <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Inter:Medium'] font-medium h-[29.944px] justify-center leading-[0] left-[73.06%] not-italic right-[7.52%] text-[#000000b3] text-[0px] top-[calc(50%-424.03px)] tracking-[-0.3px]">
              <p className="text-[16px]">
                <span className="leading-[20px]">{`Topic: `}</span>
                <span className="leading-[20px] text-black">All</span>
              </p>
            </div>
          </div>
        </div>
        <IconArrowFullDown className="absolute h-[24px] left-[1365.42px] top-[147px] w-[23.703px]" />
        <IconArrowFullDown className="absolute h-[24px] left-[986.18px] top-[146px] w-[23.703px]" />
        <IconArrowFullDown className="absolute h-[24px] left-[611.87px] top-[146px] w-[23.703px]" />
      </div>
      <div className="absolute inset-[40.36%_69.79%_56.76%_21.6%]">
        <div className="absolute inset-[-2.99%_-0.81%_0_-0.81%]">
          <img alt="" className="block max-w-none size-full" src={imgGraph1} />
        </div>
      </div>
      <div className="absolute bg-white border border-[#eff0f6] border-solid inset-[17.38%_2.85%_54.91%_58.54%] rounded-[20px] shadow-[0px_5px_20px_0px_#0000000d]" />
      <div className="-translate-x-1/2 [word-break:break-word] absolute bottom-[56.54%] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] left-[906.5px] not-italic text-[#838383] text-[9px] text-center top-[41.14%] w-[23px]">
        <p className="leading-[normal]">JAN</p>
      </div>
      <div className="-translate-x-1/2 [word-break:break-word] absolute bottom-[56.54%] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] left-[1029px] not-italic text-[#838383] text-[9px] text-center top-[41.14%] w-[24px]">
        <p className="leading-[normal]">APR</p>
      </div>
      <div className="-translate-x-1/2 [word-break:break-word] absolute bottom-[56.54%] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] left-[1152px] not-italic text-[#838383] text-[9px] text-center top-[41.14%] w-[24px]">
        <p className="leading-[normal]">JUL</p>
      </div>
      <div className="-translate-x-1/2 [word-break:break-word] absolute bottom-[56.54%] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] left-[1280px] not-italic text-[#838383] text-[9px] text-center top-[41.14%] w-[28px]">
        <p className="leading-[normal]">OCT</p>
      </div>
      <div className="-translate-x-1/2 [word-break:break-word] absolute bottom-[56.54%] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] left-[946.5px] not-italic text-[#838383] text-[9px] text-center top-[41.14%] w-[25px]">
        <p className="leading-[normal]">FEB</p>
      </div>
      <div className="-translate-x-1/2 [word-break:break-word] absolute bottom-[56.54%] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] left-[1070.5px] not-italic text-[#838383] text-[9px] text-center top-[41.14%] w-[25px]">
        <p className="leading-[normal]">MAY</p>
      </div>
      <div className="-translate-x-1/2 [word-break:break-word] absolute bottom-[56.54%] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] left-[1194.5px] not-italic text-[#838383] text-[9px] text-center top-[41.14%] w-[29px]">
        <p className="leading-[normal]">AUG</p>
      </div>
      <div className="-translate-x-1/2 [word-break:break-word] absolute bottom-[56.54%] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] left-[1322.5px] not-italic text-[#838383] text-[9px] text-center top-[41.14%] w-[27px]">
        <p className="leading-[normal]">NOV</p>
      </div>
      <div className="-translate-x-1/2 [word-break:break-word] absolute bottom-[57.06%] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] left-[986.5px] not-italic text-[#838383] text-[9px] text-center top-[41.65%] w-[29px]">
        <p className="leading-[normal]">MAR</p>
      </div>
      <div className="-translate-x-1/2 [word-break:break-word] absolute bottom-[56.54%] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] left-[1113px] not-italic text-[#838383] text-[9px] text-center top-[41.14%] w-[24px]">
        <p className="leading-[normal]">JUN</p>
      </div>
      <div className="-translate-x-1/2 [word-break:break-word] absolute bottom-[56.54%] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] left-[1236.5px] not-italic text-[#838383] text-[9px] text-center top-[41.14%] w-[25px]">
        <p className="leading-[normal]">SEP</p>
      </div>
      <div className="-translate-x-1/2 [word-break:break-word] absolute bottom-[56.54%] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] left-[1363.5px] not-italic text-[#838383] text-[9px] text-center top-[41.14%] w-[25px]">
        <p className="leading-[normal]">DEC</p>
      </div>
      <div className="absolute h-[199px] left-[903px] top-[272px] w-[10px]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle188} />
      </div>
      <div className="absolute h-[60px] left-[903px] top-[412px] w-[10px]">
        <div className="absolute inset-[-16.67%_-100%]">
          <img alt="" className="block max-w-none size-full" src={imgRectangle189} />
        </div>
      </div>
      <div className="absolute h-[199px] left-[945px] top-[272px] w-[10px]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle190} />
      </div>
      <div className="absolute h-[76px] left-[945px] top-[396px] w-[10px]">
        <div className="absolute inset-[-13.16%_-100%]">
          <img alt="" className="block max-w-none size-full" src={imgRectangle191} />
        </div>
      </div>
      <div className="absolute h-[199px] left-[986px] top-[272px] w-[10px]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle192} />
      </div>
      <div className="absolute h-[76px] left-[986px] top-[396px] w-[10px]">
        <div className="absolute inset-[-13.16%_-100%]">
          <img alt="" className="block max-w-none size-full" src={imgRectangle193} />
        </div>
      </div>
      <div className="absolute h-[199px] left-[1026px] top-[272px] w-[10px]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle194} />
      </div>
      <div className="absolute h-[122px] left-[1026px] top-[350px] w-[10px]">
        <div className="absolute inset-[-8.2%_-100%]">
          <img alt="" className="block max-w-none size-full" src={imgRectangle195} />
        </div>
      </div>
      <div className="absolute h-[199px] left-[1067px] top-[272px] w-[10px]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle196} />
      </div>
      <div className="absolute h-[138px] left-[1067px] top-[334px] w-[10px]">
        <div className="absolute inset-[-7.25%_-100%]">
          <img alt="" className="block max-w-none size-full" src={imgRectangle197} />
        </div>
      </div>
      <div className="absolute h-[199px] left-[1111px] top-[272px] w-[10px]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle198} />
      </div>
      <div className="absolute h-[106px] left-[1111px] top-[366px] w-[10px]">
        <div className="absolute inset-[-9.43%_-100%]">
          <img alt="" className="block max-w-none size-full" src={imgRectangle199} />
        </div>
      </div>
      <div className="absolute h-[199px] left-[1152px] top-[272px] w-[10px]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle200} />
      </div>
      <div className="absolute flex h-[122.559px] items-center justify-center left-[1150.27px] top-[349.44px] w-[10.86px]">
        <div className="flex-none rotate-[-0.74deg] skew-x-[-0.33deg]">
          <div className="h-[122.433px] relative w-[10px]">
            <div className="absolute inset-[-8.17%_-100%]">
              <img alt="" className="block max-w-none size-full" src={imgRectangle201} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute h-[199px] left-[1192px] top-[272px] w-[10px]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle202} />
      </div>
      <div className="absolute h-[60px] left-[1192px] top-[412px] w-[10px]">
        <div className="absolute inset-[-16.67%_-100%]">
          <img alt="" className="block max-w-none size-full" src={imgRectangle203} />
        </div>
      </div>
      <div className="absolute h-[199px] left-[1233px] top-[272px] w-[10px]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle204} />
      </div>
      <div className="absolute h-[138px] left-[1233px] top-[334px] w-[10px]">
        <div className="absolute inset-[-7.25%_-100%]">
          <img alt="" className="block max-w-none size-full" src={imgRectangle205} />
        </div>
      </div>
      <div className="absolute h-[199px] left-[1275px] top-[272px] w-[10px]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle206} />
      </div>
      <div className="absolute h-[166px] left-[1275px] top-[306px] w-[10px]">
        <div className="absolute inset-[-6.02%_-100%]">
          <img alt="" className="block max-w-none size-full" src={imgRectangle207} />
        </div>
      </div>
      <div className="absolute h-[199px] left-[1315px] top-[272px] w-[10px]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle208} />
      </div>
      <div className="absolute h-[182px] left-[1315px] top-[290px] w-[10px]">
        <div className="absolute inset-[-5.49%_-100%]">
          <img alt="" className="block max-w-none size-full" src={imgRectangle209} />
        </div>
      </div>
      <div className="absolute h-[199px] left-[1357px] top-[272px] w-[10px]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle187} />
      </div>
      <div className="absolute h-[200px] left-[1357px] top-[272px] w-[10px]">
        <div className="absolute inset-[-5%_-100%]">
          <img alt="" className="block max-w-none size-full" src={imgRectangle186} />
        </div>
      </div>
      <div className="[word-break:break-word] absolute bottom-[59.81%] contents font-['Inter:Semi_Bold'] font-semibold leading-[12.612px] left-[863px] not-italic text-[9.746px] text-black text-right top-[23.32%]">
        <p className="-translate-x-full absolute bottom-[75.53%] left-[886.14px] opacity-50 top-[23.32%] w-[21.957px]">
          400
        </p>
        <p className="-translate-x-full absolute bottom-[71.6%] left-[886.14px] opacity-50 top-[27.25%] w-[21.957px]">
          300
        </p>
        <p className="-translate-x-full absolute bottom-[67.67%] left-[886.14px] opacity-50 top-[31.19%] w-[21.957px]">
          200
        </p>
        <p className="-translate-x-full absolute bottom-[63.74%] left-[886.14px] opacity-50 top-[35.12%] w-[21.957px]">
          100
        </p>
        <p className="-translate-x-full absolute bottom-[59.81%] left-[884.96px] opacity-50 top-[39.05%] w-[21.957px]">
          0
        </p>
      </div>
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] left-[863px] not-italic text-[#4d4d4d] text-[14px] top-[225.5px] tracking-[-0.154px] w-[238px]">
        <p className="leading-[normal]">Activity</p>
      </div>
      <div className="absolute h-0 left-[863px] top-[245px] w-[511px]">
        <div className="absolute inset-[-0.8px_0_0_0]">
          <img alt="" className="block max-w-none size-full" src={imgLine23} />
        </div>
      </div>
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] left-[1323px] not-italic text-[#0f2552] text-[12px] top-[228.5px] tracking-[0.02px] w-[46px]">
        <p className="leading-[normal]">Month</p>
      </div>
      <div className="absolute flex items-center justify-center left-[1361px] size-[16px] top-[220px]">
        <div className="-rotate-90 flex-none">
          <div className="relative size-[16px]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcons} />
          </div>
        </div>
      </div>
      <div className="absolute contents left-[283px] top-[541px]">
        <div className="absolute contents left-[283px] top-[541px]">
          <div className="absolute contents left-[19.65%] right-[43.05%] top-[541px]">
            <div className="absolute contents left-[19.65%] right-[43.05%] top-[541px]">
              <div className="absolute contents left-[19.65%] right-[43.05%] top-[541px]">
                <div className="absolute bg-white border border-[#eff0f6] border-solid inset-[46.56%_43.05%_29.35%_19.65%] rounded-[20px]" />
                <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Inter:Semi_Bold'] font-semibold h-[8.853px] justify-center leading-[0] left-[21.44%] not-italic right-[62.37%] text-[#00000080] text-[14px] top-[calc(50%-10.57px)]">
                  <p className="leading-[18px]">{`Weakest Topics `}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute contents left-[377px] top-[604px]">
            <div className="absolute contents left-[377px] top-[604px]">
              <div className="absolute content-stretch flex gap-[20px] items-center left-[379.96px] top-[604px] w-[307.584px]">
                <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
                  <div className="col-1 h-[32px] ml-0 mt-0 relative row-1 w-[364px]" />
                </div>
              </div>
              <div className="absolute content-stretch flex gap-[20px] items-center left-[379.96px] top-[672px] w-[308.573px]">
                <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
                  <div className="col-1 h-[32px] ml-0 mt-0 relative row-1 w-[322px]" />
                </div>
              </div>
              <div className="absolute h-[32px] left-[379.96px] top-[740px] w-[263.996px]" />
              <div className="absolute inset-[65.58%_52.25%_33.56%_26.18%] opacity-20 rounded-[100px]" style={{ backgroundImage: "linear-gradient(178.61654110770223deg, rgb(255, 191, 26) 5.3571%, rgb(255, 64, 128) 94.643%)" }} />
              <div className="-translate-y-1/2 absolute contents left-[377px] top-[calc(50%+186px)]">
                <div className="-translate-y-1/2 absolute h-[10px] left-[377px] rounded-[100px] top-[calc(50%+186px)] w-[147.028px]" style={{ backgroundImage: "linear-gradient(177.0798313154471deg, rgb(255, 191, 26) 5.3571%, rgb(255, 64, 128) 94.643%)" }} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute h-[32px] left-[311.72px] rounded-[6px] top-[604px] w-[49.451px]">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[6px] size-full" src={imgRectangle2370} />
        </div>
        <div className="absolute h-[32px] left-[311.72px] rounded-[6px] top-[672px] w-[49.451px]">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[6px] size-full" src={imgRectangle2371} />
        </div>
        <div className="absolute h-[32px] left-[311.72px] rounded-[6px] top-[740px] w-[49.451px]">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[6px] size-full" src={imgRectangle2372} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[18px] left-[377px] not-italic text-[14px] text-black top-[calc(50%+159px)] w-[179px]">
          Company Networking
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[18px] left-[377px] not-italic text-[14px] text-black top-[calc(50%+91px)] w-[217px]">{`Compliance Basics Procedures `}</p>
        <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[18px] left-[377px] not-italic text-[14px] text-black top-[calc(50%+23px)] w-[91.979px]">
          Food Safety
        </p>
        <div className="absolute inset-[54.22%_52.25%_44.92%_26.18%] opacity-20 rounded-[100px]" style={{ backgroundImage: "linear-gradient(178.61654110770223deg, rgb(255, 191, 26) 5.3571%, rgb(255, 64, 128) 94.643%)" }} />
        <div className="absolute inset-[59.72%_52.25%_39.41%_26.18%] opacity-20 rounded-[100px]" style={{ backgroundImage: "linear-gradient(178.61654110770223deg, rgb(255, 191, 26) 5.3571%, rgb(255, 64, 128) 94.643%)" }} />
        <div className="-translate-y-1/2 absolute contents left-[377px] top-[calc(50%+54px)]">
          <div className="-translate-y-1/2 absolute h-[10px] left-[377px] rounded-[100px] top-[calc(50%+54px)] w-[250.221px]" style={{ backgroundImage: "linear-gradient(178.28315998436102deg, rgb(255, 191, 26) 5.3571%, rgb(255, 64, 128) 94.643%)" }} />
        </div>
        <div className="-translate-y-1/2 absolute contents left-[377px] top-[calc(50%+118px)]">
          <div className="-translate-y-1/2 absolute h-[10px] left-[377px] rounded-[100px] top-[calc(50%+118px)] w-[179.012px]" style={{ backgroundImage: "linear-gradient(177.6009027638939deg, rgb(255, 191, 26) 5.3571%, rgb(255, 64, 128) 94.643%)" }} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[0] not-italic right-[737px] text-[#000000b3] text-[14px] top-[calc(50%+42px)] translate-x-full w-[96px]">
          <span className="leading-[18px]">{`74% `}</span>
          <span className="leading-[18px] text-[#0000004d]">Correct</span>
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[0] not-italic right-[737px] text-[#000000b3] text-[14px] top-[calc(50%+110px)] translate-x-full w-[96px]">
          <span className="leading-[18px]">{`52% `}</span>
          <span className="leading-[18px] text-[#0000004d]">Correct</span>
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[0] not-italic right-[736.63px] text-[#000000b3] text-[14px] top-[calc(50%+177px)] translate-x-full w-[95.935px]">
          <span className="leading-[18px]">{`36% `}</span>
          <span className="leading-[18px] text-[#0000004d]">Correct</span>
        </p>
      </div>
      <div className="absolute contents left-[842.74px] top-[541px]">
        <div className="absolute contents left-[842.74px] top-[541px]">
          <div className="absolute contents left-[58.52%] right-[2.85%] top-[541px]">
            <div className="absolute contents left-[58.52%] right-[2.85%] top-[541px]">
              <div className="absolute contents left-[58.52%] right-[2.85%] top-[541px]">
                <div className="absolute bg-white border border-[#eff0f6] border-solid inset-[46.56%_2.85%_29.35%_58.52%] rounded-[20px]" />
                <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Inter:Semi_Bold'] font-semibold h-[8.101px] justify-center leading-[0] left-[60.31%] not-italic right-[22.92%] text-[#00000080] text-[14px] top-[calc(50%-10.95px)]">
                  <p className="leading-[18px]">Strongest Topics</p>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute contents left-[940.1px] top-[604px]">
            <div className="absolute contents left-[940.1px] top-[604px]">
              <div className="absolute content-stretch flex gap-[20px] items-center left-[943.17px] top-[604px] w-[318.569px]">
                <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
                  <div className="col-1 h-[32px] ml-0 mt-0 relative row-1 w-[364px]" />
                </div>
              </div>
              <div className="absolute content-stretch flex gap-[20px] items-center left-[943.17px] top-[672px] w-[319.594px]">
                <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
                  <div className="col-1 h-[32px] ml-0 mt-0 relative row-1 w-[322px]" />
                </div>
              </div>
              <div className="absolute h-[32px] left-[943.17px] top-[740px] w-[273.424px]" />
              <div className="absolute inset-[65.58%_12.38%_33.56%_65.28%] opacity-20 rounded-[100px]" style={{ backgroundImage: "linear-gradient(-89.99999747130497deg, rgb(47, 234, 155) 15.5%, rgb(127, 221, 83) 85.5%)" }} />
              <div className="-translate-y-1/2 absolute contents left-[940.1px] top-[calc(50%+186px)]">
                <div className="-translate-y-1/2 absolute h-[10px] left-[940.1px] rounded-[100px] top-[calc(50%+186px)] w-[152.279px]" style={{ backgroundImage: "linear-gradient(-89.99999880281067deg, rgb(47, 234, 155) 15.5%, rgb(127, 221, 83) 85.5%)" }} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute h-[32px] left-[872.49px] rounded-[6px] top-[604px] w-[51.217px]">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[6px] size-full" src={imgRectangle2373} />
        </div>
        <div className="absolute h-[32px] left-[872.49px] rounded-[6px] top-[672px] w-[51.217px]">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[6px] size-full" src={imgRectangle2374} />
        </div>
        <div className="absolute h-[32px] left-[872.49px] rounded-[6px] top-[740px] w-[51.217px]">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[6px] size-full" src={imgRectangle2375} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[18px] left-[940.1px] not-italic text-[14px] text-black top-[calc(50%+159px)] w-[145.456px]">
          Social Media Policies
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[18px] left-[940px] not-italic text-[14px] text-black top-[calc(50%+91px)] w-[186px]">{`Cyber Security Basics `}</p>
        <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[18px] left-[940px] not-italic text-[14px] text-black top-[calc(50%+23px)] w-[152px]">{`Covid Protocols `}</p>
        <div className="absolute inset-[54.22%_12.38%_44.92%_65.28%] opacity-20 rounded-[100px]" style={{ backgroundImage: "linear-gradient(-89.99999747130497deg, rgb(47, 234, 155) 15.5%, rgb(127, 221, 83) 85.5%)" }} />
        <div className="absolute inset-[59.72%_12.38%_39.41%_65.28%] opacity-20 rounded-[100px]" style={{ backgroundImage: "linear-gradient(-89.99999747130497deg, rgb(47, 234, 155) 15.5%, rgb(127, 221, 83) 85.5%)" }} />
        <div className="-translate-y-1/2 absolute contents left-[940.1px] top-[calc(50%+54px)]">
          <div className="-translate-y-1/2 absolute h-[10px] left-[940.1px] rounded-[100px] top-[calc(50%+54px)] w-[259.158px]" style={{ backgroundImage: "linear-gradient(-89.99999796254846deg, rgb(47, 234, 155) 15.5%, rgb(127, 221, 83) 85.5%)" }} />
        </div>
        <div className="-translate-y-1/2 absolute contents left-[940.1px] top-[calc(50%+118px)]">
          <div className="-translate-y-1/2 absolute h-[10px] left-[940.1px] rounded-[100px] top-[calc(50%+118px)] w-[185.405px]" style={{ backgroundImage: "linear-gradient(-89.99999854237646deg, rgb(47, 234, 155) 15.5%, rgb(127, 221, 83) 85.5%)" }} />
        </div>
        <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[0] not-italic right-[161.87px] text-[#000000b3] text-[14px] top-[calc(50%+42px)] translate-x-full w-[86.044px]">
          <span className="leading-[18px]">{`95% `}</span>
          <span className="leading-[18px] text-[#0000004d]">Correct</span>
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[0] not-italic right-[161.87px] text-[#000000b3] text-[14px] top-[calc(50%+110px)] translate-x-full w-[87.069px]">
          <span className="leading-[18px]">{`92% `}</span>
          <span className="leading-[18px] text-[#0000004d]">Correct</span>
        </p>
        <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[0] not-italic right-[161.87px] text-[#000000b3] text-[14px] top-[calc(50%+177px)] translate-x-full w-[99.361px]">
          <span className="leading-[18px]">{`89% `}</span>
          <span className="leading-[18px] text-[#0000004d]">Correct</span>
        </p>
      </div>
      <IconInfoCircleLine className="absolute left-[435px] size-[11px] top-[394px]" />
    </div>;
}
