export interface BinanceDTO {
  code: string;
  message: string | null;
  messageDetail: string | null;
  data: {
    adv: {
      advNo: string;
      tradeType: string;
      asset: string;
      fiatUnit: string;
      price: string; // Importante: convertir a número después
      surplusAmount: string;
      minSingleTransAmount: string;
      maxSingleTransAmount: string;
      tradeMethods: {
        payType: string;
        tradeMethodName: string;
      }[];
      assetScale: number;
      fiatScale: number;
    };
    advertiser: {
      userNo: string;
      nickName: string;
      monthOrderCount: number;
      monthFinishRate: number;
      userType: string;
    };
  }[];
  total: number;
  success: boolean;
}
