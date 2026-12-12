## tokenizes: tokens

```
comment[0,15|2,13|0,2]/* name[16,17] ([17,18] name[18,19] =>[20,22] {[23,24] ([27,28] name[28,31] )[31,32] ([32,33] ([33,34] name[34,37] )[37,38] ([38,39] num[39,40] +/-[40,41] ([41,42] num[42,43] )[43,44] )[44,45] )[45,46] return[49,55] ([56,57] num[57,58] )[58,59] ;[59,60] }[61,62] )[62,63] comment[65,81|67,79|65,67]/* name[82,83] ([83,84] name[84,85] =>[86,88] {[89,90] ([93,94] name[94,97] )[97,98] ([98,99] ([99,100] name[100,103] )[103,104] ([104,105] num[105,106] +/-[106,107] ([107,108] num[108,109] )[109,110] )[110,111] )[111,112] return[115,121] ([122,123] num[123,124] )[124,125] ;[125,126] }[127,128] )[128,129] comment[131,152|133,150|131,133]/* name[153,156] name[157,158] =[159,160] name[161,162] ([162,163] name[163,164] =>[165,167] {[168,169] return[172,178] ([179,180] num[180,181] )[181,182] ;[182,183] }[184,185] )[185,186] const[188,193] name[194,196] =[197,198] comment[199,218|201,216|199,201]/* ([219,220] name[220,225] )[225,226] ;[226,227] end=228
```

## parses: tree

```
Program[0,228] sourceType="module"
  body[0]: ExpressionStatement[16,63]
    expression: CallExpression[16,63]
      callee: Identifier[16,17] name="z"
      arguments: ArrowFunctionExpression[18,62]
        params: Identifier[18,19] name="x"
        body: BlockStatement[23,62]
          body[0]: ExpressionStatement[27,46]
            expression: CallExpression[27,46]
              callee: Identifier[28,31] name="foo"
              arguments: CallExpression[33,45]
                callee: Identifier[34,37] name="bar"
                arguments: BinaryExpression[39,44] operator="+"
                  left: Literal[39,40] value=2 raw="2"
                  right: Literal[42,43] value=3 raw="3"
          body[1]: ReturnStatement[49,60]
            argument: Literal[57,58] value=1 raw="1"
  body[1]: ExpressionStatement[82,129]
    expression: CallExpression[82,129]
      callee: Identifier[82,83] name="z"
      arguments: ArrowFunctionExpression[84,128]
        params: Identifier[84,85] name="x"
        body: BlockStatement[89,128]
          body[0]: ExpressionStatement[93,112]
            expression: CallExpression[93,112]
              callee: Identifier[94,97] name="foo"
              arguments: CallExpression[99,111]
                callee: Identifier[100,103] name="bar"
                arguments: BinaryExpression[105,110] operator="+"
                  left: Literal[105,106] value=2 raw="2"
                  right: Literal[108,109] value=3 raw="3"
          body[1]: ReturnStatement[115,126]
            argument: Literal[123,124] value=1 raw="1"
  body[2]: VariableDeclaration[153,186] kind="let"
    declarations: VariableDeclarator[157,186]
      id: Identifier[157,158] name="q"
      init: CallExpression[161,186]
        callee: Identifier[161,162] name="z"
        arguments: ArrowFunctionExpression[163,185]
          params: Identifier[163,164] name="x"
          body: BlockStatement[168,185]
            body: ReturnStatement[172,183]
              argument: Literal[180,181] value=1 raw="1"
  body[3]: VariableDeclaration[188,227] kind="const"
    declarations: VariableDeclarator[194,226]
      id: Identifier[194,196] name="w1"
      init: Identifier[220,225] name="value"
```

## prints {"mode":"beautify"}: code

```
z(
  x => {
    foo(bar(2 + 3));
    return 1;
  }
);
z(
  x => {
    foo(bar(2 + 3));
    return 1;
  }
);
let q = z(x => 1);
const w1 = value;
```

## prints {"mode":"minify"}: code

```
z(x=>{foo(bar(2+3));return 1});z(x=>{foo(bar(2+3));return 1});let q=z(x=>1);const w1=value;
```

## prints {"mode":"copy"}: code

```
/* @type { } */
z(x => {
  (foo)((bar)(2+(3)))
  return (1);
})

/** @type { } */
z(x => {
  (foo)((bar)(2+(3)))
  return (1);
})

/** @type {number} */
let q = z(x => {
  return (1);
})

const w1 = /** @typefoo Foo */ (value);

```
