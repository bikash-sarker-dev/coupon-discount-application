import React, { useEffect, useRef, useState } from "react";
import { CopyToClipboard } from "react-copy-to-clipboard";
import { FaRegCopy } from "react-icons/fa";
import { TbSquareRoundedCheckFilled } from "react-icons/tb";
import { toast } from "react-toastify";

const Coupons = ({ coupon }) => {
  const { condition, coupon_code, description, expiry_date } = coupon;
  const newValue = useRef();

  const [value, setValue] = useState(coupon_code);
  const [copied, setCopied] = useState(false);
  const [copySuccessful, setCopySuccessful] = useState(false);

  const onClick = React.useCallback(() => {
    setValue(newValue?.current?.innerText);
    setCopySuccessful(true);
    toast.success(`The coupon code copy: ${value} `);
  }, []);

  const onCopy = React.useCallback(() => {
    setCopied(true);
  }, []);

  useEffect(() => {
    setValue(newValue?.current?.innerText);
  }, []);

  return (
    <div className="border max-w-md p-3 rounded-xl my-4">
      <ul className="text-sm space-y-2">
        <li>
          {" "}
          <span className="font-medium ">Condition :</span> {condition}
        </li>
        <li className="flex gap-2 items-center">
          {" "}
          <span className="font-medium ">Coupon code :</span>{" "}
          <span
            ref={newValue}
            className=" bg-green-100  w-3/5 px-2 py-1 border rounded-lg flex justify-between"
          >
            {coupon_code}
            <CopyToClipboard
              onCopy={onCopy}
              options={{ message: "Whoa!" }}
              text={value}
            >
              <button onClick={onClick}>
                {copySuccessful ? (
                  <TbSquareRoundedCheckFilled className="text-xl text-green-400" />
                ) : (
                  <FaRegCopy className="text-lg" />
                )}
              </button>
            </CopyToClipboard>
          </span>
        </li>
        <li>
          {" "}
          <span className="font-medium ">Discount Percent :</span> {description}
        </li>
        <li>
          {" "}
          <span className="font-medium ">Expiry_date :</span> {expiry_date}
        </li>
      </ul>
    </div>
  );
};

export default Coupons;
