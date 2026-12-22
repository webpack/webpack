## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] const[23,28] name[29,32] =[33,34] ([35,36] )[36,37] =>[38,40] num[41,43] ;[43,44] const[54,59] name[60,67] =[68,69] ([70,71] name[71,74] )[74,75] =>[76,78] {[79,80] return[93,99] {[100,101] name[101,104] }[104,105] }[114,115] const[125,130] name[131,136] =[137,138] ([139,140] name[140,144] =[145,146] name[147,154] ([154,155] name[155,158] ([158,159] )[159,160] )[160,161] )[161,162] =>[163,165] {[166,167] name[180,184] .[184,185] name[185,188] ==/!=/===/!==[189,192] num[193,195] &&[196,198] name[199,203] ([203,204] )[204,205] ;[205,206] }[215,216] name[226,231] ([231,232] )[232,233] ;[233,234] end=235
```

## parses: tree

```
Program[0,235] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: VariableDeclaration[23,44] kind="const"
    declarations: VariableDeclarator[29,43]
      id: Identifier[29,32] name="foo"
      init: ArrowFunctionExpression[35,43] expression
        body: Literal[41,43] value=42 raw="42"
  body[2]: VariableDeclaration[54,115] kind="const"
    declarations: VariableDeclarator[60,115]
      id: Identifier[60,67] name="getData"
      init: ArrowFunctionExpression[70,115]
        params: Identifier[71,74] name="val"
        body: BlockStatement[79,115]
          body: ReturnStatement[93,105]
            argument: ObjectExpression[100,105]
              properties: Property[101,104] shorthand kind="init"
                key: Identifier[101,104] name="val"
                value: Identifier[101,104] name="val"
  body[3]: VariableDeclaration[125,216] kind="const"
    declarations: VariableDeclarator[131,216]
      id: Identifier[131,136] name="print"
      init: ArrowFunctionExpression[139,216]
        params: AssignmentPattern[140,161]
          left: Identifier[140,144] name="data"
          right: CallExpression[147,161]
            callee: Identifier[147,154] name="getData"
            arguments: CallExpression[155,160]
              callee: Identifier[155,158] name="foo"
        body: BlockStatement[166,216]
          body: ExpressionStatement[180,206]
            expression: LogicalExpression[180,205] operator="&&"
              left: BinaryExpression[180,195] operator="==="
                left: MemberExpression[180,188]
                  object: Identifier[180,184] name="data"
                  property: Identifier[185,188] name="val"
                right: Literal[193,195] value=42 raw="42"
              right: CallExpression[199,205]
                callee: Identifier[199,203] name="pass"
  body[4]: ExpressionStatement[226,234]
    expression: CallExpression[226,233]
      callee: Identifier[226,231] name="print"
```

## prints {"mode":"beautify"}: code

```
"use strict";

const foo = () => 42;

const getData = (val) => ({ val: val });

const print = (data = getData(foo())) => {
  data.val === 42 && pass();
};

print();
```

## prints {"mode":"minify"}: code

```
"use strict";const foo=()=>42;const getData=val=>({val:val});const print=(data=getData(foo()))=>{data.val===42&&pass()};print();
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020}: code

```
"use strict";const foo=()=>42,getData=val=>({val}),print=(t=getData(foo()))=>{t.val===42&&pass()};print();
```

## prints {"mode":"copy"}: code

```
"use strict";

        const foo = () => 42;

        const getData = (val) => {
            return {val}
        }

        const print = (data = getData(foo())) => {
            data.val === 42 && pass();
        }

        print();

```
