import React, { useEffect, useState } from "react";
import { callApi } from "../funcs/callApi";

// สมมติ type ของข้อมูลที่ API ส่งกลับมา
interface ProductReject {
  id: number;
  name: string;
  job: string;
  color: string;
  prd_name: string;
}

// สมมติว่าคุณมี callApi อยู่แล้ว
// import { callApi } from "../utils/api"; // <- ปรับ path ตามโปรเจ็กต์คุณ

export const ProductRejectTable: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        // 🔹ส่ง body ตามที่ backend ต้องการ
        const res = await callApi<any>({
          method: "POST",
          url: "http://10.17.86.83:8000/api/smart_P1/get_product_reject_p1/",
          body: {
            pd_name: "SOA-331S-0D", // สมมติส่งชื่อ product
            date: "2025-09-08", // สมมติส่งวันที่
            // หรือ field อื่นๆตาม API กำหนด
          },
        });

        if (res && res.status === "OK") {
          // สมมติ backend ส่ง array ของข้อมูลอยู่ใน res.data
          setData(res.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);
  return (
    <div>
      {loading ? (
        <div>Loading…</div>
      ) : (
        <table>
          <thead>
            <tr>
              <th>…</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, idx) => (
              <tr key={idx}>
                <td>{item.prd_name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

