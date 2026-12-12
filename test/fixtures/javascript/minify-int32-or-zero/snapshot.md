## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,20] )[20,21] {[22,23] return[25,31] [[32,33] ([33,34] name[34,39] <</>>/>>>[40,42] num[43,44] )[44,45] |[46,47] num[48,49] ,[49,50] num[51,52] |[53,54] ([55,56] name[56,61] &[62,63] num[64,67] )[67,68] ,[68,69] !/~[70,71] ([71,72] name[72,77] <</>>/>>>[78,80] num[81,82] )[82,83] |[84,85] num[86,87] ,[87,88] ([89,90] name[90,95] <</>>/>>>[96,98] num[99,100] )[100,101] ^[102,103] num[104,105] ][105,106] ;[106,107] }[108,109] function[110,118] name[119,126] ([126,127] name[127,132] ,[132,133] name[134,139] )[139,140] {[141,142] return[144,150] ([151,152] name[152,157] <</>>/>>>[158,160] name[161,166] )[166,167] |[168,169] num[170,171] ;[171,172] }[173,174] name[175,182] .[182,183] name[183,186] ([186,187] name[187,192] ([192,193] num[193,197] )[197,198] ,[198,199] name[200,207] ([207,208] num[208,212] ,[212,213] num[214,215] )[215,216] )[216,217] ;[217,218] end=219
```

## parses: tree

```
Program[0,219] sourceType="module"
  body[0]: FunctionDeclaration[0,109]
    id: Identifier[9,14] name="bytes"
    params: Identifier[15,20] name="value"
    body: BlockStatement[22,109]
      body: ReturnStatement[25,107]
        argument: ArrayExpression[32,106]
          elements[0]: BinaryExpression[33,49] operator="|"
            left: BinaryExpression[34,44] operator=">>"
              left: Identifier[34,39] name="value"
              right: Literal[43,44] value=8 raw="8"
            right: Literal[48,49] value=0 raw="0"
          elements[1]: BinaryExpression[51,68] operator="|"
            left: Literal[51,52] value=0 raw="0"
            right: BinaryExpression[56,67] operator="&"
              left: Identifier[56,61] name="value"
              right: Literal[64,67] value=255 raw="255"
          elements[2]: BinaryExpression[70,87] operator="|"
            left: UnaryExpression[70,83] prefix operator="~"
              argument: BinaryExpression[72,82] operator=">>"
                left: Identifier[72,77] name="value"
                right: Literal[81,82] value=1 raw="1"
            right: Literal[86,87] value=0 raw="0"
          elements[3]: BinaryExpression[89,105] operator="^"
            left: BinaryExpression[90,100] operator="<<"
              left: Identifier[90,95] name="value"
              right: Literal[99,100] value=2 raw="2"
            right: Literal[104,105] value=0 raw="0"
  body[1]: FunctionDeclaration[110,174]
    id: Identifier[119,126] name="unknown"
    params[0]: Identifier[127,132] name="value"
    params[1]: Identifier[134,139] name="shift"
    body: BlockStatement[141,174]
      body: ReturnStatement[144,172]
        argument: BinaryExpression[151,171] operator="|"
          left: BinaryExpression[152,166] operator=">>"
            left: Identifier[152,157] name="value"
            right: Identifier[161,166] name="shift"
          right: Literal[170,171] value=0 raw="0"
  body[2]: ExpressionStatement[175,218]
    expression: CallExpression[175,217]
      callee: MemberExpression[175,186]
        object: Identifier[175,182] name="console"
        property: Identifier[183,186] name="log"
      arguments[0]: CallExpression[187,198]
        callee: Identifier[187,192] name="bytes"
        arguments: Literal[193,197] value=1000 raw="1000"
      arguments[1]: CallExpression[200,216]
        callee: Identifier[200,207] name="unknown"
        arguments[0]: Literal[208,212] value=1000 raw="1000"
        arguments[1]: Literal[214,215] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function bytes(value) {
  return [value >> 8 | 0, 0 | value & 255, ~(value >> 1) | 0, value << 2 ^ 0];
}
function unknown(value, shift) {
  return value >> shift | 0;
}
console.log(bytes(1e3), unknown(1e3, 2));
```

## prints {"mode":"minify"}: code

```
function bytes(value){return[value>>8|0,0|value&255,~(value>>1)|0,value<<2^0]}function unknown(value,shift){return value>>shift|0}console.log(bytes(1e3),unknown(1e3,2));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function bytes(value){return[value>>8,value&255,~(value>>1),value<<2]}function unknown(value,shift){return value>>shift|0}console.log(bytes(1e3),unknown(1e3,2));
```

## prints {"mode":"copy"}: code

```
function bytes(value) {
	return [(value >> 8) | 0, 0 | (value & 255), ~(value >> 1) | 0, (value << 2) ^ 0];
}
function unknown(value, shift) {
	return (value >> shift) | 0;
}
console.log(bytes(1000), unknown(1000, 2));

```
