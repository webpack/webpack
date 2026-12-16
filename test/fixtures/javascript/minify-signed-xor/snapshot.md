## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,15] )[15,16] {[17,18] return[20,26] [[27,28] ([28,29] name[29,30] ^[31,32] +/-[33,34] num[34,35] )[35,36] |[37,38] num[39,40] ,[40,41] ([42,43] +/-[43,44] num[44,45] ^[46,47] name[48,49] )[49,50] |[51,52] num[53,54] ][54,55] ;[55,56] }[57,58] name[59,66] .[66,67] name[67,70] ([70,71] name[71,75] ([75,76] num[76,77] )[77,78] ,[78,79] name[80,84] ([84,85] num[85,88] )[88,89] ,[89,90] name[91,95] ([95,96] +/-[96,97] num[97,107] )[107,108] )[108,109] ;[109,110] end=111
```

## parses: tree

```
Program[0,111] sourceType="module"
  body[0]: FunctionDeclaration[0,58]
    id: Identifier[9,13] name="flip"
    params: Identifier[14,15] name="x"
    body: BlockStatement[17,58]
      body: ReturnStatement[20,56]
        argument: ArrayExpression[27,55]
          elements[0]: BinaryExpression[28,40] operator="|"
            left: BinaryExpression[29,35] operator="^"
              left: Identifier[29,30] name="x"
              right: UnaryExpression[33,35] prefix operator="-"
                argument: Literal[34,35] value=1 raw="1"
            right: Literal[39,40] value=0 raw="0"
          elements[1]: BinaryExpression[42,54] operator="|"
            left: BinaryExpression[43,49] operator="^"
              left: UnaryExpression[43,45] prefix operator="-"
                argument: Literal[44,45] value=1 raw="1"
              right: Identifier[48,49] name="x"
            right: Literal[53,54] value=0 raw="0"
  body[1]: ExpressionStatement[59,110]
    expression: CallExpression[59,109]
      callee: MemberExpression[59,70]
        object: Identifier[59,66] name="console"
        property: Identifier[67,70] name="log"
      arguments[0]: CallExpression[71,78]
        callee: Identifier[71,75] name="flip"
        arguments: Literal[76,77] value=0 raw="0"
      arguments[1]: CallExpression[80,89]
        callee: Identifier[80,84] name="flip"
        arguments: Literal[85,88] value=1.5 raw="1.5"
      arguments[2]: CallExpression[91,108]
        callee: Identifier[91,95] name="flip"
        arguments: UnaryExpression[96,107] prefix operator="-"
          argument: Literal[97,107] value=2147483648 raw="2147483648"
```

## prints {"mode":"beautify"}: code

```
function flip(x) {
  return [x ^ -1 | 0, -1 ^ x | 0];
}
console.log(flip(0), flip(1.5), flip(-0x80000000));
```

## prints {"mode":"minify"}: code

```
function flip(x){return[x^-1|0,-1^x|0]}console.log(flip(0),flip(1.5),flip(-0x80000000));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function flip(x){return[x^-1,-1^x]}console.log(flip(0),flip(1.5),flip(-0x80000000));
```

## prints {"mode":"copy"}: code

```
function flip(x) {
	return [(x ^ -1) | 0, (-1 ^ x) | 0];
}
console.log(flip(0), flip(1.5), flip(-2147483648));

```
