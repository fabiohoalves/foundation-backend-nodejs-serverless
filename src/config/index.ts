import AppSettingsLocal from './appsettings-local.json'
import AppSettingsDev from "./appsettings-dev.json";

export default class Config {
  private static instance: any;
  static appSettings: any = Config.getInstance();
  private static getInstance() {
    if (!Config.instance) {
      Config.instance = Config.getAppSettings();
    }
    return Config.instance;
  }
  private static getAppSettings() {
    if (process.env.STAGE === 'dev') {
      return AppSettingsDev;
    }
    return AppSettingsLocal;
  }
}