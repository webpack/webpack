## tokenizes: tokens

```
name[0,3] name[4,5] =[5,6] {[6,7] name[7,10] name[11,12] ([12,13] )[13,14] {[14,15] name[15,22] .[22,23] name[23,26] ([26,27] string[27,32|28,31]="get" )[32,33] ;[33,34] return[34,40] function[41,49] ([49,50] )[50,51] {[51,52] string[52,64|53,63]="use strict" ;[64,65] name[65,72] .[72,73] name[73,76] ([76,77] string[77,86|78,85]="unbound" ,[86,87] this[87,91] ==/!=/===/!==[91,94] name[94,103] )[103,104] }[104,105] }[105,106] }[106,107] ;[107,108] function[108,116] name[117,121] ([121,122] name[122,123] )[123,124] {[124,125] name[125,128] name[129,130] ;[130,131] num[131,132] ||[132,134] ([134,135] name[135,136] =[136,137] name[137,138] .[138,139] name[139,140] )[140,141] ==/!=/===/!==[141,143] null[143,147] &&[147,149] name[149,150] ([150,151] )[151,152] ||[152,154] name[154,161] .[161,162] name[162,165] ([165,166] string[166,176|167,175]="fallback" )[176,177] }[177,178] name[178,182] ([182,183] name[183,184] )[184,185] ;[185,186] end=187
```

## parses: tree

```
Program[0,187] sourceType="module"
  body[0]: VariableDeclaration[0,108] kind="let"
    declarations: VariableDeclarator[4,107]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[6,107]
        properties: Property[7,106] kind="get"
          key: Identifier[11,12] name="f"
          value: FunctionExpression[12,106]
            body: BlockStatement[14,106]
              body[0]: ExpressionStatement[15,34]
                expression: CallExpression[15,33]
                  callee: MemberExpression[15,26]
                    object: Identifier[15,22] name="console"
                    property: Identifier[23,26] name="log"
                  arguments: Literal[27,32] value="get" raw="'get'"
              body[1]: ReturnStatement[34,105]
                argument: FunctionExpression[41,105]
                  body: BlockStatement[51,105]
                    body[0]: ExpressionStatement[52,65] directive="use strict"
                      expression: Literal[52,64] value="use strict" raw="'use strict'"
                    body[1]: ExpressionStatement[65,104]
                      expression: CallExpression[65,104]
                        callee: MemberExpression[65,76]
                          object: Identifier[65,72] name="console"
                          property: Identifier[73,76] name="log"
                        arguments[0]: Literal[77,86] value="unbound" raw="'unbound'"
                        arguments[1]: BinaryExpression[87,103] operator="==="
                          left: ThisExpression[87,91]
                          right: Identifier[94,103] name="undefined"
  body[1]: FunctionDeclaration[108,178]
    id: Identifier[117,121] name="test"
    params: Identifier[122,123] name="o"
    body: BlockStatement[124,178]
      body[0]: VariableDeclaration[125,131] kind="let"
        declarations: VariableDeclarator[129,130]
          id: Identifier[129,130] name="t"
      body[1]: ExpressionStatement[131,177]
        expression: LogicalExpression[131,177] operator="||"
          left: LogicalExpression[131,152] operator="||"
            left: Literal[131,132] value=0 raw="0"
            right: LogicalExpression[134,152] operator="&&"
              left: BinaryExpression[134,147] operator="!="
                left: AssignmentExpression[135,140] operator="="
                  left: Identifier[135,136] name="t"
                  right: MemberExpression[137,140]
                    object: Identifier[137,138] name="o"
                    property: Identifier[139,140] name="f"
                right: Literal[143,147] raw="null"
              right: CallExpression[149,152]
                callee: Identifier[149,150] name="t"
          right: CallExpression[154,177]
            callee: MemberExpression[154,165]
              object: Identifier[154,161] name="console"
              property: Identifier[162,165] name="log"
            arguments: Literal[166,176] value="fallback" raw="'fallback'"
  body[2]: ExpressionStatement[178,186]
    expression: CallExpression[178,185]
      callee: Identifier[178,182] name="test"
      arguments: Identifier[183,184] name="o"
```

## prints {"mode":"beautify"}: code

```
let o =
  {
    get f() {
      console.log("get");
      return function() {
        "use strict";
        console.log("unbound", this === undefined);
      };
    }
  };
function test(o) {
  let t;
  0 || (t = o.f) != null && t() || console.log("fallback");
}
test(o);
```

## prints {"mode":"minify"}: code

```
let o={get f(){console.log("get");return function(){"use strict";console.log("unbound",this===undefined)}}};function test(o){let t;0||(t=o.f)!=null&&t()||console.log("fallback")}test(o);
```

## prints {"ecma":2020,"compress":{"ecma":2020},"mangle":false,"module":false,"mode":"minify"}: code

```
let o={get f(){return console.log("get"),function(){"use strict";console.log("unbound",this===void 0)}}};function test(o){(0,o.f)?.()||console.log("fallback")}test(o);
```

## prints {"mode":"copy"}: code

```
let o={get f(){console.log('get');return function(){'use strict';console.log('unbound',this===undefined)}}};function test(o){let t;0||(t=o.f)!=null&&t()||console.log('fallback')}test(o);

```
