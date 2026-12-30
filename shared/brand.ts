/**
 * 品牌与发布配置：换品牌、换更新服务器只改这里。
 */
export const BRAND = {
  /** 产品名（窗口标题、界面、安装包） */
  name: '棱镜',
  /** 副标题 */
  slogan: '直播中控助手',
  /** 英文名 */
  englishName: 'Prism',
  /**
   * 自动更新服务器地址（需以 / 结尾，存放 latest.yml / CHANGELOG.md / 安装包）。
   * 留空则关闭在线更新。
   */
  updateURL: '' as string,
} as const
