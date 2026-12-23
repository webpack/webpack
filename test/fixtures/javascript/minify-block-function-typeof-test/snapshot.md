## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] for[19,22] ([23,24] ;[24,25] name[26,27] </>/<=/>=[28,29] num[30,31] ;[31,32] name[33,34] ++/--[34,36] )[36,37] {[38,39] if[52,54] ([55,56] typeof[56,62] name[63,64] ==/!=/===/!==[65,68] string[69,79|70,78]="function" )[79,80] break[81,86] ;[86,87] function[100,108] name[109,110] ([110,111] )[111,112] {[113,114] }[114,115] }[124,125] name[134,141] .[141,142] name[142,145] ([145,146] name[146,147] )[147,148] ;[148,149] end=149
```

## parses: tree

```
Program[0,149] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="let"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="n"
      init: Literal[8,9] value=0 raw="0"
  body[1]: ForStatement[19,125]
    test: BinaryExpression[26,31] operator="<"
      left: Identifier[26,27] name="n"
      right: Literal[30,31] value=2 raw="2"
    update: UpdateExpression[33,36] operator="++"
      argument: Identifier[33,34] name="n"
    body: BlockStatement[38,125]
      body[0]: IfStatement[52,87]
        test: BinaryExpression[56,79] operator="==="
          left: UnaryExpression[56,64] prefix operator="typeof"
            argument: Identifier[63,64] name="f"
          right: Literal[69,79] value="function" raw="'function'"
        consequent: BreakStatement[81,87]
      body[1]: FunctionDeclaration[100,115]
        id: Identifier[109,110] name="f"
        body: BlockStatement[113,115]
  body[2]: ExpressionStatement[134,149]
    expression: CallExpression[134,148]
      callee: MemberExpression[134,145]
        object: Identifier[134,141] name="console"
        property: Identifier[142,145] name="log"
      arguments: Identifier[146,147] name="n"
```

## prints {"mode":"beautify"}: code

```
let n = 0;
for (;n < 2; n++) {
  if (typeof f === "function") break;
  function f() {}
}
console.log(n);
```

## prints {"mode":"minify"}: code

```
let n=0;for(;n<2;n++){if(typeof f==="function")break;function f(){}}console.log(n);
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify"}: code

```
let n=0;for(;n<2;n++){break;function f(){}}console.log(n);
```

## prints {"mode":"copy"}: code

```
let n = 0;
        for (; n < 2; n++) {
            if (typeof f === 'function') break;
            function f() {}
        }
        console.log(n);
```

## prints {"mode":"minify","compress":{"ecma":2020},"mangle":true,"module":false,"ecma":2020}: code

```
let n=0;for(;n<2;n++){break;function f(){}}console.log(n);
```
