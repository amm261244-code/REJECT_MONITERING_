import axios, { AxiosRequestConfig, Method } from "axios";
import Swal from "sweetalert2";
//import Swal_Process_loading from "@/utility/Sweet_alert/Swal_Process_loading";
import SwalServerError from "@/utility/Sweet_alert/Swal_server_error";
import SwalNetworkError from "@/utility/Sweet_alert/Swal_newwork_error";

type HttpMethod = Extract<Method, "GET" | "POST" | "PUT" | "PATCH" | "DELETE">;

interface CallApiOptions {
  method: HttpMethod;
  url: string;
  params?: any; // ใช้กับ GET/DELETE
  body?: any; // ใช้กับ POST/PUT/PATCH
  headers?: Record<string, string>;
  timeoutMs?: number; // default 15000
  //showLoading?: boolean; // default true
  loadingTitle?: string;
  loadingMessage?: string;
  loadingIcon?: string; // default "⌛"
}

// คืน T หรือ null ถ้ามี error
export const callApi = async <T = any,>(
  opts: CallApiOptions
): Promise<T | null> => {
  const {
    method,
    url,
    params,
    body,
    headers,
    timeoutMs = 15000,
    //showLoading = true,
    // loadingTitle = "กำลังดำเนินการ",
    // loadingMessage = "ระบบกำลังประมวลผลข้อมูลของคุณ",
    // loadingIcon = "⌛",
  } = opts;

  try {
    // if (showLoading) {
    //   await Swal_Process_loading({
    //     title: loadingTitle,
    //     message: loadingMessage,
    //     showProgress: false,
    //     icon: loadingIcon,
    //   });
    // }

    const config: AxiosRequestConfig = {
      method,
      url,
      headers,
      timeout: timeoutMs,
    };

    if (params) config.params = params;
    if (body) config.data = body;

    const res = await axios.request<T>(config);

    // ปิด Swal เสมอเมื่อสำเร็จ
    Swal.close();

    // ใช้รูปแบบเดิมของคุณ: ตรวจทั้ง HTTP และ payload status
    if (res.status === 200) {
      const payloadStatus = (res.data as any)?.status;
      if (payloadStatus === "OK") {
        return res.data as T;
      }
      // ถ้า API ส่ง status อื่นกลับมาก็ส่งให้ผู้ใช้ตัดสินใจต่อ
      return res.data as T;
    }

    // กรณี HTTP ไม่ใช่ 200
    await SwalServerError({ error: { response: res } as any });
    return null;
  } catch (error: any) {
    // ปิด Swal ถ้าค้างอยู่
    try {
      Swal.close();
    } catch {}

    if (error?.response) {
      await SwalServerError({ error });
    } else {
      // await SwalNetworkError({ error });
    }
    return null;
  }
};
