## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] name[12,16] ([16,17] function[17,25] ([25,26] )[26,27] {[27,28] }[28,29] )[29,30] ;[30,31] var[31,34] name[35,36] =[36,37] string[37,49|38,48]="transition" ;[49,50] function[50,58] name[59,60] ([60,61] name[61,62] )[62,63] {[63,64] return[64,70] name[71,72] ==/!=/===/!==[72,75] name[75,76] ?[76,77] num[77,78] :[78,79] name[79,80] ==/!=/===/!==[80,83] name[83,84] +/-[84,85] num[85,86] ?[86,87] num[87,88] :[88,89] name[89,90] }[90,91] name[91,97] .[97,98] name[98,99] =[99,100] name[100,101] ;[101,102] name[102,108] .[108,109] name[109,110] =[110,111] name[111,112] }[112,113] )[113,114] ([114,115] )[115,116] end=116
```

## parses: tree

```
Program[0,116] sourceType="module"
  body: ExpressionStatement[0,116]
    expression: CallExpression[0,116]
      callee: FunctionExpression[1,113]
        body: BlockStatement[11,113]
          body[0]: ExpressionStatement[12,31]
            expression: CallExpression[12,30]
              callee: Identifier[12,16] name="init"
              arguments: FunctionExpression[17,29]
                body: BlockStatement[27,29]
          body[1]: VariableDeclaration[31,50] kind="var"
            declarations: VariableDeclarator[35,49]
              id: Identifier[35,36] name="N"
              init: Literal[37,49] value="transition" raw="\"transition\""
          body[2]: FunctionDeclaration[50,91]
            id: Identifier[59,60] name="g"
            params: Identifier[61,62] name="a"
            body: BlockStatement[63,91]
              body: ReturnStatement[64,90]
                argument: ConditionalExpression[71,90]
                  test: BinaryExpression[71,76] operator="==="
                    left: Identifier[71,72] name="a"
                    right: Identifier[75,76] name="N"
                  consequent: Literal[77,78] value=1 raw="1"
                  alternate: ConditionalExpression[79,90]
                    test: BinaryExpression[79,86] operator="==="
                      left: Identifier[79,80] name="a"
                      right: BinaryExpression[83,86] operator="+"
                        left: Identifier[83,84] name="N"
                        right: Literal[85,86] value=1 raw="1"
                    consequent: Literal[87,88] value=2 raw="2"
                    alternate: Identifier[89,90] name="N"
          body[3]: ExpressionStatement[91,102]
            expression: AssignmentExpression[91,101] operator="="
              left: MemberExpression[91,99]
                object: Identifier[91,97] name="window"
                property: Identifier[98,99] name="g"
              right: Identifier[100,101] name="g"
          body[4]: ExpressionStatement[102,112]
            expression: AssignmentExpression[102,112] operator="="
              left: MemberExpression[102,110]
                object: Identifier[102,108] name="window"
                property: Identifier[109,110] name="h"
              right: Identifier[111,112] name="g"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    init(function () {});
    var N = "transition";
    function g(a) {
      return a === N ? 1 : a === N + 1 ? 2 : N;
    }
    window.g = g;
    window.h = g;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){init(function(){});var N="transition";function g(a){return a===N?1:a===N+1?2:N}window.g=g;window.h=g})();
```

## prints {"mode":"copy"}: code

```
(function(){init(function(){});var N="transition";function g(a){return a===N?1:a===N+1?2:N}window.g=g;window.h=g})()
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(){init(function(){});var N="transition";function g(a){return a===N?1:a===N+1?2:N}window.g=g,window.h=g}();
```
