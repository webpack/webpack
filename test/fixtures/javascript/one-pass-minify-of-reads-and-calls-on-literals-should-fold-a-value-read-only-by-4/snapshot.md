## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] {[6,7] name[7,8] ([8,9] )[9,10] {[10,11] return[11,17] this[18,22] ==/!=/===/!==[22,25] name[25,26] }[26,27] }[27,28] ;[28,29] function[29,37] name[38,39] ([39,40] )[40,41] {[41,42] name[42,45] name[46,47] =[47,48] name[48,49] .[49,50] name[50,51] ;[51,52] return[52,58] name[59,60] ==/!=/===/!==[60,62] null[62,66] ?[66,67] name[67,68] ([68,69] )[69,70] :[70,71] void[71,75] num[76,77] }[77,78] function[78,86] name[87,88] ([88,89] )[89,90] {[90,91] name[91,94] name[95,96] =[96,97] name[97,98] ;[98,99] return[99,105] name[106,107] ==/!=/===/!==[107,109] null[109,113] ?[113,114] name[114,115] .[115,116] name[116,117] ([117,118] )[118,119] :[119,120] void[120,124] num[125,126] }[126,127] name[127,134] .[134,135] name[135,138] ([138,139] name[139,140] ([140,141] )[141,142] ,[142,143] name[143,144] ([144,145] )[145,146] )[146,147] end=147
```

## parses: tree

```
Program[0,147] sourceType="module"
  body[0]: VariableDeclaration[0,29] kind="var"
    declarations: VariableDeclarator[4,28]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[6,28]
        properties: Property[7,27] method kind="init"
          key: Identifier[7,8] name="m"
          value: FunctionExpression[8,27]
            body: BlockStatement[10,27]
              body: ReturnStatement[11,26]
                argument: BinaryExpression[18,26] operator="==="
                  left: ThisExpression[18,22]
                  right: Identifier[25,26] name="o"
  body[1]: FunctionDeclaration[29,78]
    id: Identifier[38,39] name="l"
    body: BlockStatement[41,78]
      body[0]: VariableDeclaration[42,52] kind="let"
        declarations: VariableDeclarator[46,51]
          id: Identifier[46,47] name="a"
          init: MemberExpression[48,51]
            object: Identifier[48,49] name="o"
            property: Identifier[50,51] name="m"
      body[1]: ReturnStatement[52,77]
        argument: ConditionalExpression[59,77]
          test: BinaryExpression[59,66] operator="!="
            left: Identifier[59,60] name="a"
            right: Literal[62,66] raw="null"
          consequent: CallExpression[67,70]
            callee: Identifier[67,68] name="a"
          alternate: UnaryExpression[71,77] prefix operator="void"
            argument: Literal[76,77] value=0 raw="0"
  body[2]: FunctionDeclaration[78,127]
    id: Identifier[87,88] name="p"
    body: BlockStatement[90,127]
      body[0]: VariableDeclaration[91,99] kind="let"
        declarations: VariableDeclarator[95,98]
          id: Identifier[95,96] name="a"
          init: Identifier[97,98] name="o"
      body[1]: ReturnStatement[99,126]
        argument: ConditionalExpression[106,126]
          test: BinaryExpression[106,113] operator="!="
            left: Identifier[106,107] name="a"
            right: Literal[109,113] raw="null"
          consequent: CallExpression[114,119]
            callee: MemberExpression[114,117]
              object: Identifier[114,115] name="a"
              property: Identifier[116,117] name="m"
          alternate: UnaryExpression[120,126] prefix operator="void"
            argument: Literal[125,126] value=0 raw="0"
  body[3]: ExpressionStatement[127,147]
    expression: CallExpression[127,147]
      callee: MemberExpression[127,138]
        object: Identifier[127,134] name="console"
        property: Identifier[135,138] name="log"
      arguments[0]: CallExpression[139,142]
        callee: Identifier[139,140] name="l"
      arguments[1]: CallExpression[143,146]
        callee: Identifier[143,144] name="p"
```

## prints {"mode":"beautify"}: code

```
var o = {
  m() {
    return this === o;
  },
};
function l() {
  let a = o.m;
  return a != null ? a() : void 0;
}
function p() {
  let a = o;
  return a != null ? a.m() : void 0;
}
console.log(l(), p());
```

## prints {"mode":"minify"}: code

```
var o={m(){return this===o}};function l(){let a=o.m;return a!=null?a():void 0}function p(){let a=o;return a!=null?a.m():void 0}console.log(l(),p());
```

## prints {"mode":"copy"}: code

```
var o={m(){return this===o}};function l(){let a=o.m;return a!=null?a():void 0}function p(){let a=o;return a!=null?a.m():void 0}console.log(l(),p())
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
var o={m(){return this===o}};function l(){let a=o.m;return a?.()}function p(){let a=o;return a?.m()}console.log(l(),p());
```
