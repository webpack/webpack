## tokenizes: tokens

```
var[0,3] name[4,23] ;[23,24] ([25,26] function[26,34] ([35,36] )[36,37] {[38,39] comment[40,59|42,59|40,42]// string[64,76|65,75]="use strict" ;[76,77] var[82,85] name[86,105] =[106,107] ([108,109] {[109,110] }[118,119] )[119,120] ;[120,121] function[126,134] name[135,154] ([154,155] name[155,163] )[163,164] {[165,166] var[175,178] name[179,185] =[186,187] name[188,212] [[212,213] name[213,221] ][221,222] =[223,224] {[225,226] name[239,241] :[241,242] name[243,251] ,[251,252] name[265,271] :[271,272] false[273,278] ,[278,279] name[292,299] :[299,300] {[301,302] }[302,303] }[313,314] ;[314,315] name[325,344] [[344,345] name[345,353] ][353,354] .[354,355] name[355,359] ([359,360] name[360,366] .[366,367] name[367,374] ,[374,375] name[376,382] ,[382,383] name[384,390] .[390,391] name[391,398] ,[398,399] name[400,419] )[419,420] ;[420,421] name[430,436] .[436,437] name[437,443] =[444,445] true[446,450] ;[450,451] return[460,466] name[467,473] .[473,474] name[474,481] ;[481,482] }[488,489] var[495,498] name[499,518] =[519,520] name[521,540] ([540,541] string[541,580|542,579]="webpack/container/entry/specific_page" )[580,581] ;[581,582] name[587,606] =[607,608] name[609,628] ;[628,629] }[632,633] )[633,634] ([634,635] )[635,636] ;[641,642] end=642
```

## parses: tree

```
Program[0,642] sourceType="module"
  body[0]: VariableDeclaration[0,24] kind="var"
    declarations: VariableDeclarator[4,23]
      id: Identifier[4,23] name="specific_microfront"
  body[1]: ExpressionStatement[25,642]
    expression: CallExpression[25,636]
      callee: FunctionExpression[26,633]
        body: BlockStatement[38,633]
          body[0]: ExpressionStatement[64,77] directive="use strict"
            expression: Literal[64,76] value="use strict" raw="\"use strict\""
          body[1]: VariableDeclaration[82,121] kind="var"
            declarations: VariableDeclarator[86,120]
              id: Identifier[86,105] name="__webpack_modules__"
              init: ObjectExpression[109,119]
          body[2]: FunctionDeclaration[126,489]
            id: Identifier[135,154] name="__webpack_require__"
            params: Identifier[155,163] name="moduleId"
            body: BlockStatement[165,489]
              body[0]: VariableDeclaration[175,315] kind="var"
                declarations: VariableDeclarator[179,314]
                  id: Identifier[179,185] name="module"
                  init: AssignmentExpression[188,314] operator="="
                    left: MemberExpression[188,222] computed
                      object: Identifier[188,212] name="__webpack_module_cache__"
                      property: Identifier[213,221] name="moduleId"
                    right: ObjectExpression[225,314]
                      properties[0]: Property[239,251] kind="init"
                        key: Identifier[239,241] name="id"
                        value: Identifier[243,251] name="moduleId"
                      properties[1]: Property[265,278] kind="init"
                        key: Identifier[265,271] name="loaded"
                        value: Literal[273,278] value=false raw="false"
                      properties[2]: Property[292,303] kind="init"
                        key: Identifier[292,299] name="exports"
                        value: ObjectExpression[301,303]
              body[1]: ExpressionStatement[325,421]
                expression: CallExpression[325,420]
                  callee: MemberExpression[325,359]
                    object: MemberExpression[325,354] computed
                      object: Identifier[325,344] name="__webpack_modules__"
                      property: Identifier[345,353] name="moduleId"
                    property: Identifier[355,359] name="call"
                  arguments[0]: MemberExpression[360,374]
                    object: Identifier[360,366] name="module"
                    property: Identifier[367,374] name="exports"
                  arguments[1]: Identifier[376,382] name="module"
                  arguments[2]: MemberExpression[384,398]
                    object: Identifier[384,390] name="module"
                    property: Identifier[391,398] name="exports"
                  arguments[3]: Identifier[400,419] name="__webpack_require__"
              body[2]: ExpressionStatement[430,451]
                expression: AssignmentExpression[430,450] operator="="
                  left: MemberExpression[430,443]
                    object: Identifier[430,436] name="module"
                    property: Identifier[437,443] name="loaded"
                  right: Literal[446,450] value=true raw="true"
              body[3]: ReturnStatement[460,482]
                argument: MemberExpression[467,481]
                  object: Identifier[467,473] name="module"
                  property: Identifier[474,481] name="exports"
          body[3]: VariableDeclaration[495,582] kind="var"
            declarations: VariableDeclarator[499,581]
              id: Identifier[499,518] name="__webpack_exports__"
              init: CallExpression[521,581]
                callee: Identifier[521,540] name="__webpack_require__"
                arguments: Literal[541,580] value="webpack/container/entry/specific_page" raw="\"webpack/container/entry/specific_page\""
          body[4]: ExpressionStatement[587,629]
            expression: AssignmentExpression[587,628] operator="="
              left: Identifier[587,606] name="specific_microfront"
              right: Identifier[609,628] name="__webpack_exports__"
```

## prints {"mode":"beautify"}: code

```
var specific_microfront;
(
  function () {
    "use strict";
    var __webpack_modules__ = {};
    function __webpack_require__(moduleId) {
      var module =
        __webpack_module_cache__[moduleId] = {
          id: moduleId,
          loaded: false,
          exports: {},
        };

      __webpack_modules__[moduleId].call(
        module.exports,
        module,
        module.exports,
        __webpack_require__
      );
      module.loaded = true;
      return module.exports;
    }

    var __webpack_exports__ =
      __webpack_require__("webpack/container/entry/specific_page");
    specific_microfront = __webpack_exports__;
  }
)();
```

## prints {"mode":"minify"}: code

```
var specific_microfront;(function(){"use strict";var __webpack_modules__={};function __webpack_require__(moduleId){var module=__webpack_module_cache__[moduleId]={id:moduleId,loaded:false,exports:{}};__webpack_modules__[moduleId].call(module.exports,module,module.exports,__webpack_require__);module.loaded=true;return module.exports}var __webpack_exports__=__webpack_require__("webpack/container/entry/specific_page");specific_microfront=__webpack_exports__})();
```

## prints {"compress":{"defaults":true,"toplevel":false,"passes":10},"mangle":false,"mode":"minify","module":false,"sourceType":"script"}: code

```
var specific_microfront;!function(){"use strict";var __webpack_modules__={};specific_microfront=function __webpack_require__(moduleId){var module=__webpack_module_cache__[moduleId]={id:moduleId,loaded:!1,exports:{}};return __webpack_modules__[moduleId].call(module.exports,module,module.exports,__webpack_require__),module.loaded=!0,module.exports}("webpack/container/entry/specific_page")}();
```

## prints {"mode":"copy"}: code

```
var specific_microfront;
(function () { // webpackBootstrap
    "use strict";
    var __webpack_modules__ = ({



    });
    function __webpack_require__(moduleId) {
        var module = __webpack_module_cache__[moduleId] = {
            id: moduleId,
            loaded: false,
            exports: {}

        };

        __webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);
        module.loaded = true;
        return module.exports;

    }

    var __webpack_exports__ = __webpack_require__("webpack/container/entry/specific_page");
    specific_microfront = __webpack_exports__;


})()
    ;
```

## prints {"mode":"minify","compress":{"defaults":true,"toplevel":false,"passes":10},"mangle":false}: code

```
var specific_microfront;!function(){"use strict";var __webpack_modules__={};specific_microfront=function __webpack_require__(moduleId){var module=__webpack_module_cache__[moduleId]={id:moduleId,loaded:!1,exports:{}};return __webpack_modules__[moduleId].call(module.exports,module,module.exports,__webpack_require__),module.loaded=!0,module.exports}("webpack/container/entry/specific_page")}();
```
