## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] name[12,16] ([16,17] function[17,25] ([25,26] )[26,27] {[27,28] }[28,29] )[29,30] ;[30,31] var[31,34] name[35,44] =[44,45] string[45,57|46,56]="transition" ;[57,58] function[58,66] name[67,68] ([68,69] name[69,70] )[70,71] {[71,72] return[72,78] name[79,80] ==/!=/===/!==[80,83] name[83,92] ?[92,93] num[93,94] :[94,95] name[95,96] ==/!=/===/!==[96,99] name[99,108] +/-[108,109] num[109,110] ?[110,111] num[111,112] :[112,113] name[113,122] }[122,123] name[123,129] .[129,130] name[130,131] =[131,132] name[132,133] ;[133,134] name[134,140] .[140,141] name[141,142] =[142,143] name[143,144] }[144,145] )[145,146] ([146,147] )[147,148] end=148
```

## parses: tree

```
Program[0,148] sourceType="module"
  body: ExpressionStatement[0,148]
    expression: CallExpression[0,148]
      callee: FunctionExpression[1,145]
        body: BlockStatement[11,145]
          body[0]: ExpressionStatement[12,31]
            expression: CallExpression[12,30]
              callee: Identifier[12,16] name="init"
              arguments: FunctionExpression[17,29]
                body: BlockStatement[27,29]
          body[1]: VariableDeclaration[31,58] kind="var"
            declarations: VariableDeclarator[35,57]
              id: Identifier[35,44] name="LONG_NAME"
              init: Literal[45,57] value="transition" raw="\"transition\""
          body[2]: FunctionDeclaration[58,123]
            id: Identifier[67,68] name="g"
            params: Identifier[69,70] name="a"
            body: BlockStatement[71,123]
              body: ReturnStatement[72,122]
                argument: ConditionalExpression[79,122]
                  test: BinaryExpression[79,92] operator="==="
                    left: Identifier[79,80] name="a"
                    right: Identifier[83,92] name="LONG_NAME"
                  consequent: Literal[93,94] value=1 raw="1"
                  alternate: ConditionalExpression[95,122]
                    test: BinaryExpression[95,110] operator="==="
                      left: Identifier[95,96] name="a"
                      right: BinaryExpression[99,110] operator="+"
                        left: Identifier[99,108] name="LONG_NAME"
                        right: Literal[109,110] value=1 raw="1"
                    consequent: Literal[111,112] value=2 raw="2"
                    alternate: Identifier[113,122] name="LONG_NAME"
          body[3]: ExpressionStatement[123,134]
            expression: AssignmentExpression[123,133] operator="="
              left: MemberExpression[123,131]
                object: Identifier[123,129] name="window"
                property: Identifier[130,131] name="g"
              right: Identifier[132,133] name="g"
          body[4]: ExpressionStatement[134,144]
            expression: AssignmentExpression[134,144] operator="="
              left: MemberExpression[134,142]
                object: Identifier[134,140] name="window"
                property: Identifier[141,142] name="h"
              right: Identifier[143,144] name="g"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    init(function () {});
    var LONG_NAME = "transition";
    function g(a) {
      return a === LONG_NAME ? 1 : a === LONG_NAME + 1 ? 2 : LONG_NAME;
    }
    window.g = g;
    window.h = g;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){init(function(){});var LONG_NAME="transition";function g(a){return a===LONG_NAME?1:a===LONG_NAME+1?2:LONG_NAME}window.g=g;window.h=g})();
```

## prints {"mode":"copy"}: code

```
(function(){init(function(){});var LONG_NAME="transition";function g(a){return a===LONG_NAME?1:a===LONG_NAME+1?2:LONG_NAME}window.g=g;window.h=g})()
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(){init(function(){});function g(a){return a==="transition"?1:a==="transition1"?2:"transition"}window.g=g,window.h=g}();
```
