## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] name[12,16] ([16,17] function[17,25] ([25,26] )[26,27] {[27,28] }[28,29] )[29,30] ;[30,31] var[31,34] name[35,44] =[44,45] num[45,46] ;[46,47] function[47,55] name[56,57] ([57,58] name[58,59] )[59,60] {[60,61] return[61,67] name[68,69] ==/!=/===/!==[69,72] name[72,81] ?[81,82] num[82,83] :[83,84] name[84,93] }[93,94] name[94,100] .[100,101] name[101,102] =[102,103] name[103,104] ;[104,105] name[105,111] .[111,112] name[112,113] =[113,114] name[114,115] }[115,116] )[116,117] ([117,118] )[118,119] end=120
```

## parses: tree

```
Program[0,120] sourceType="module"
  body: ExpressionStatement[0,119]
    expression: CallExpression[0,119]
      callee: FunctionExpression[1,116]
        body: BlockStatement[11,116]
          body[0]: ExpressionStatement[12,31]
            expression: CallExpression[12,30]
              callee: Identifier[12,16] name="init"
              arguments: FunctionExpression[17,29]
                body: BlockStatement[27,29]
          body[1]: VariableDeclaration[31,47] kind="var"
            declarations: VariableDeclarator[35,46]
              id: Identifier[35,44] name="LONG_NAME"
              init: Literal[45,46] value=7 raw="7"
          body[2]: FunctionDeclaration[47,94]
            id: Identifier[56,57] name="g"
            params: Identifier[58,59] name="a"
            body: BlockStatement[60,94]
              body: ReturnStatement[61,93]
                argument: ConditionalExpression[68,93]
                  test: BinaryExpression[68,81] operator="==="
                    left: Identifier[68,69] name="a"
                    right: Identifier[72,81] name="LONG_NAME"
                  consequent: Literal[82,83] value=1 raw="1"
                  alternate: Identifier[84,93] name="LONG_NAME"
          body[3]: ExpressionStatement[94,105]
            expression: AssignmentExpression[94,104] operator="="
              left: MemberExpression[94,102]
                object: Identifier[94,100] name="window"
                property: Identifier[101,102] name="g"
              right: Identifier[103,104] name="g"
          body[4]: ExpressionStatement[105,115]
            expression: AssignmentExpression[105,115] operator="="
              left: MemberExpression[105,113]
                object: Identifier[105,111] name="window"
                property: Identifier[112,113] name="h"
              right: Identifier[114,115] name="g"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    init(function () {});
    var LONG_NAME = 7;
    function g(a) {
      return a === LONG_NAME ? 1 : LONG_NAME;
    }
    window.g = g;
    window.h = g;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){init(function(){});var LONG_NAME=7;function g(a){return a===LONG_NAME?1:LONG_NAME}window.g=g;window.h=g})();
```

## prints {"mode":"copy"}: code

```
(function(){init(function(){});var LONG_NAME=7;function g(a){return a===LONG_NAME?1:LONG_NAME}window.g=g;window.h=g})()

```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
!function(){init(function(){});function n(n){return n===7?1:7}window.g=n,window.h=n}();
```
