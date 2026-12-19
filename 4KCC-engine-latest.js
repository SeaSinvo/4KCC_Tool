/**
 * 4KCC 引擎临时停用 · 接口占位（stub）
 * 作用：保留对外接口名，被调用时统一返回停用报错，不执行任何转谱。
 * 说明：合法接入者看到后请联系 B 站 SeaSinvo。
 */
(function () {
  // 统一报错 message：单条字符串内用 \n 分行，弹窗按 pre-wrap 折行显示
  var MESSAGE = '近期检测到 4KCC 出现异常偏高的谱面转换次数，引擎已临时停用。\n· 使用本引擎的用户：请等待恢复，暂时无法使用转谱功能；如您存在异常使用情况，或了解相关线索，欢迎联系 B 站 SeaSinvo。\n· 接入本引擎 js 的开发者，或使用其他基于 4KCC 转谱算法的转谱工具的用户：请联系 B 站 SeaSinvo，我们有一些使用情况需要向您了解。\n· B 站空间：https://space.bilibili.com/3546837967440731';

  // 基础报错对象；同步方法直接返回副本，异步方法用 Promise.resolve 包一层
  function baseErr() {
    return {
      ok: false,
      code: 'ENGINE_DISABLED',
      message: MESSAGE,
      data: [],
      levels: [],
      file: null,
      blob: null,
      warnings: []
    };
  }

  // 原本返回 Promise 的方法（首页会 await）
  function asyncErr() {
    return Promise.resolve(baseErr());
  }

  // 原本同步返回的方法（首页直接读返回值）
  function syncErr() {
    return baseErr();
  }

  var api = {
    version: '0.1.2',

    // 异步接口
    InputChart: asyncErr,
    PutoutChart: asyncErr,

    // 同步接口
    InputPreviewData: syncErr,
    PutoutLevels: syncErr,
    InputLevel: syncErr,
    PutoutData: syncErr,
    InputData: syncErr,
    Putout4kz: syncErr,
    InputParams: syncErr,
    InputGoal: syncErr,
    PutoutFile: syncErr,
    Reset: syncErr,

    // 内部调试接口
    _debugState: function () {
      return null;
    }
  };

  // 注册到全局，与原引擎同名，首页可正常识别到引擎
  window.__4kccEngine = api;

  // 控制台同步留一份通知
  var group = (typeof console.group === 'function');
  if (group) console.group('【4KCC 引擎临时停用通知】');
  console.warn(MESSAGE);
  if (group) console.groupEnd();

  // 同时挂一个可读标记，便于页面侧读取
  window.__4KCC_NOTICE__ = {
    message: MESSAGE,
    stopped: true
  };
})();
