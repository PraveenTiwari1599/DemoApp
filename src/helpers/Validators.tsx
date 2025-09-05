import { AppToast } from './CommonResource';

export const VALIDATE = {
  EMAIL:
    /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,3}))$/,
  ALPHABET_ONLY: /^[a-zA-Z \s]*$/,
  MOBILE: /^\d{10}$/,
};

export const Validators = {
  checkAlphabet: (name: string, value: any, minm?: number, maxm?: number) => {
    var min = minm || 1;
    var max = maxm || 30;
    if (value) {
      if (!VALIDATE.ALPHABET_ONLY.test(value)) {
        AppToast(name + ' is invalid.');
        return false;
      } else if (value.length < min || value.length > max) {
        AppToast(`${name} must be between ${min} to ${max} characters.`);
        return false;
      }
      return true;
    } else {
      AppToast(name + ' is required.');
      return false;
    }
  },

  checkEmail(name: string, value: any) {
    if (value) {
      if (value?.length < 5) {
        AppToast('Email address is too short.');
        return false;
      }
      if (!VALIDATE.EMAIL.test(value)) {
        AppToast(`${name} is invalid.`);
        return false;
      }
    } else {
      AppToast(`${name} is required.`);
      return false;
    }
    return true;
  },

  checkPhoneNumber: (
    name: string,
    value: any,
    minm?: number,
    maxm?: number,
  ) => {
    var min = minm || 11;
    var max = maxm || 20;
    if (value) {
      if (!VALIDATE.MOBILE.test(value)) {
        AppToast(`${name} is invalid.`);
        return false;
      } else if (value.length < min || value.length > max) {
        AppToast(`${name} should be greater than ${min - 1} digits.`);
        return false;
      }
      return true;
    } else {
      AppToast(`${name} is required.`);
      return false;
    }
  },

  checkRequire: (name: string, value: any) => {
    if (value) {
      return true;
    } else {
      AppToast(`${name} is required.`);
      return false;
    }
  },

  checkRequireSelect: (name: string, value: any) => {
    if (value) {
      return true;
    } else {
      AppToast(`Please select ${name}`);
      return false;
    }
  },

  checkPassword: (name: string, value: any) => {
    var min = 8;
    var max = 30;
    if (value) {
      if (value.length < min || value.length > max) {
        AppToast(
          `${name} entered must be between ${min} to ${max} characters.`,
        );
        return false;
      }
      return true;
    } else {
      AppToast(`${name} is required.`);
      return false;
    }
  },
  checkEmpty: (name: string, value: any) => {
    if (value) {
      return true;
    } else {
      AppToast(`${name} is required.`);
      return false;
    }
  },
  checkArrayEmpty: (name: string, value: any) => {
    if (value?.length != 0) {
      return true;
    } else {
      AppToast(`${name} is required.`);
      return false;
    }
  },
  checkBoolean: (name: string, value: any) => {
    if (value == true) {
      return true;
    } else {
      AppToast(`${name} is required.`);
      return false;
    }
  },
};
