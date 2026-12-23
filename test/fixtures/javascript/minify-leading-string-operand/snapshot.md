## tokenizes: tokens

```
comment[0,73|2,73|0,2]// typeof[74,80] function[81,89] ([90,91] )[91,92] {[93,94] }[94,95] /[96,97] name[98,103] /[104,105] name[106,111] ;[111,112] function[113,121] name[122,130] ([130,131] )[131,132] {[133,134] do[135,137] {[138,139] string[140,146|141,145]="text" /[147,148] name[149,155] ([155,156] )[156,157] ;[157,158] }[159,160] while[161,166] ([167,168] num[168,169] )[169,170] ;[170,171] return[172,178] this[179,183] ==/!=/===/!==[184,187] name[188,197] ;[197,198] }[199,200] end=201
```

## parses: tree

```
Program[0,201] sourceType="module"
  body[0]: ExpressionStatement[74,112]
    expression: BinaryExpression[74,111] operator="/"
      left: BinaryExpression[74,103] operator="/"
        left: UnaryExpression[74,95] prefix operator="typeof"
          argument: FunctionExpression[81,95]
            body: BlockStatement[93,95]
        right: Identifier[98,103] name="value"
      right: Identifier[106,111] name="other"
  body[1]: FunctionDeclaration[113,200]
    id: Identifier[122,130] name="fromLoop"
    body: BlockStatement[133,200]
      body[0]: DoWhileStatement[135,171]
        body: BlockStatement[138,160]
          body: ExpressionStatement[140,158]
            expression: BinaryExpression[140,157] operator="/"
              left: Literal[140,146] value="text" raw="\"text\""
              right: CallExpression[149,157]
                callee: Identifier[149,155] name="divide"
        test: Literal[168,169] value=0 raw="0"
      body[1]: ReturnStatement[172,198]
        argument: BinaryExpression[179,197] operator="==="
          left: ThisExpression[179,183]
          right: Identifier[188,197] name="undefined"
```

## prints {"mode":"beautify"}: code

```
typeof function () {} / value / other;
function fromLoop() {
  do {
    "text" / divide();
  } while (0);
  return this === undefined;
}
```

## prints {"mode":"minify"}: code

```
typeof function(){}/value/other;function fromLoop(){do{"text"/divide()}while(0);return this===undefined}
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
"function"/value/other;function fromLoop(){return"text"/divide(),this===void 0}
```

## prints {"mode":"minify","compress":{"side_effects":false,"sequences":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
"function"/value/other;function fromLoop(){"text"/divide();return this===void 0}
```

## prints {"mode":"beautify","compress":{"side_effects":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
"function" / value / other;
function fromLoop() {
  {
"text" / divide();
}
  return this === void 0;
}
```

## prints {"mode":"minify","compress":{"side_effects":false,"ecma":5},"mangle":true,"module":false,"sourceType":"script","ecma":5}: code

```
"function"/value/other;function fromLoop(){return"text"/divide(),this===void 0}
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":false,"module":false,"sourceType":"script","format":{"semicolons":false}}: code

```
"function"/value/other
function fromLoop(){return"text"/divide(),this===void 0}
```

## prints {"mode":"copy"}: code

```
// A string an operator reads is no directive, so nothing goes before it.
typeof function () {} / value / other;
function fromLoop() { do { "text" / divide(); } while (0); return this === undefined; }

```
