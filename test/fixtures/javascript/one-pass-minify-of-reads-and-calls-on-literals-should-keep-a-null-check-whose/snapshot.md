## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] return[14,20] ([20,21] name[21,22] ==/!=/===/!==[22,24] null[24,28] ?[28,29] name[29,30] .[30,31] name[31,32] :[32,33] void[33,37] num[38,39] )[39,40] ([40,41] )[41,42] }[42,43] function[43,51] name[52,53] ([53,54] name[54,55] )[55,56] {[56,57] return[57,63] delete[64,70] ([70,71] name[71,72] ==/!=/===/!==[72,74] null[74,78] ?[78,79] name[79,80] .[80,81] name[81,82] :[82,83] void[83,87] num[88,89] )[89,90] }[90,91] function[91,99] name[100,101] ([101,102] name[102,103] )[103,104] {[104,105] return[105,111] ([111,112] name[112,113] ==/!=/===/!==[113,115] null[115,119] ?[119,120] name[120,121] .[121,122] name[122,123] :[123,124] void[124,128] num[129,130] )[130,131] `[131,132] template[132,132] `[132,133] }[133,134] function[134,142] name[143,144] ([144,145] name[145,146] )[146,147] {[147,148] return[148,154] name[155,156] ==/!=/===/!==[156,158] null[158,162] ?[162,163] name[163,164] .[164,165] name[165,166] :[166,167] void[167,171] num[172,173] }[173,174] end=174
```

## parses: tree

```
Program[0,174] sourceType="module"
  body[0]: FunctionDeclaration[0,43]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="x"
    body: BlockStatement[13,43]
      body: ReturnStatement[14,42]
        argument: CallExpression[20,42]
          callee: ConditionalExpression[21,39]
            test: BinaryExpression[21,28] operator="!="
              left: Identifier[21,22] name="x"
              right: Literal[24,28] raw="null"
            consequent: MemberExpression[29,32]
              object: Identifier[29,30] name="x"
              property: Identifier[31,32] name="m"
            alternate: UnaryExpression[33,39] prefix operator="void"
              argument: Literal[38,39] value=0 raw="0"
  body[1]: FunctionDeclaration[43,91]
    id: Identifier[52,53] name="g"
    params: Identifier[54,55] name="x"
    body: BlockStatement[56,91]
      body: ReturnStatement[57,90]
        argument: UnaryExpression[64,90] prefix operator="delete"
          argument: ConditionalExpression[71,89]
            test: BinaryExpression[71,78] operator="!="
              left: Identifier[71,72] name="x"
              right: Literal[74,78] raw="null"
            consequent: MemberExpression[79,82]
              object: Identifier[79,80] name="x"
              property: Identifier[81,82] name="m"
            alternate: UnaryExpression[83,89] prefix operator="void"
              argument: Literal[88,89] value=0 raw="0"
  body[2]: FunctionDeclaration[91,134]
    id: Identifier[100,101] name="h"
    params: Identifier[102,103] name="x"
    body: BlockStatement[104,134]
      body: ReturnStatement[105,133]
        argument: TaggedTemplateExpression[111,133]
          tag: ConditionalExpression[112,130]
            test: BinaryExpression[112,119] operator="!="
              left: Identifier[112,113] name="x"
              right: Literal[115,119] raw="null"
            consequent: MemberExpression[120,123]
              object: Identifier[120,121] name="x"
              property: Identifier[122,123] name="m"
            alternate: UnaryExpression[124,130] prefix operator="void"
              argument: Literal[129,130] value=0 raw="0"
          quasi: TemplateLiteral[131,133]
            quasis: TemplateElement[132,132] value={"raw":"","cooked":""} tail
  body[3]: FunctionDeclaration[134,174]
    id: Identifier[143,144] name="k"
    params: Identifier[145,146] name="x"
    body: BlockStatement[147,174]
      body: ReturnStatement[148,173]
        argument: ConditionalExpression[155,173]
          test: BinaryExpression[155,162] operator="!="
            left: Identifier[155,156] name="x"
            right: Literal[158,162] raw="null"
          consequent: MemberExpression[163,166]
            object: Identifier[163,164] name="x"
            property: Identifier[165,166] name="m"
          alternate: UnaryExpression[167,173] prefix operator="void"
            argument: Literal[172,173] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function f(x) {
  return (x != null ? x.m : void 0)();
}
function g(x) {
  return delete (x != null ? x.m : void 0);
}
function h(x) {
  return (x != null ? x.m : void 0)``;
}
function k(x) {
  return x != null ? x.m : void 0;
}
```

## prints {"mode":"minify"}: code

```
function f(x){return(x!=null?x.m:void 0)()}function g(x){return delete(x!=null?x.m:void 0)}function h(x){return(x!=null?x.m:void 0)``}function k(x){return x!=null?x.m:void 0}
```

## prints {"mode":"copy"}: code

```
function f(x){return(x!=null?x.m:void 0)()}function g(x){return delete(x!=null?x.m:void 0)}function h(x){return(x!=null?x.m:void 0)``}function k(x){return x!=null?x.m:void 0}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function f(x){return(x!=null?x.m:void 0)()}function g(x){return x!=null&&x.m,!0}function h(x){return(x!=null?x.m:void 0)``}function k(x){return x?.m}
```
