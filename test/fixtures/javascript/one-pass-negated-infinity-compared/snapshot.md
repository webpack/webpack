## tokenizes: tokens

```
function[0,8] name[9,23] ([23,24] name[24,25] )[25,26] {[27,28] return[30,36] name[37,38] ==/!=/===/!==[39,42] num[43,44] &&[45,47] num[48,49] /[50,51] name[52,53] ==/!=/===/!==[54,57] +/-[58,59] name[59,67] ;[67,68] }[69,70] function[71,79] name[80,88] ([88,89] name[89,97] ,[97,98] name[99,100] )[100,101] {[102,103] return[105,111] num[112,113] /[114,115] name[116,117] ==/!=/===/!==[118,121] +/-[122,123] name[123,131] ;[131,132] }[133,134] name[135,142] .[142,143] name[143,146] ([146,147] name[147,161] ([161,162] +/-[162,163] num[163,164] )[164,165] ,[165,166] name[167,181] ([181,182] num[182,183] )[183,184] ,[184,185] name[186,194] ([194,195] num[195,196] ,[196,197] num[198,201] )[201,202] )[202,203] ;[203,204] end=205
```

## parses: tree

```
Program[0,205] sourceType="module"
  body[0]: FunctionDeclaration[0,70]
    id: Identifier[9,23] name="isNegativeZero"
    params: Identifier[24,25] name="n"
    body: BlockStatement[27,70]
      body: ReturnStatement[30,68]
        argument: LogicalExpression[37,67] operator="&&"
          left: BinaryExpression[37,44] operator="==="
            left: Identifier[37,38] name="n"
            right: Literal[43,44] value=0 raw="0"
          right: BinaryExpression[48,67] operator="==="
            left: BinaryExpression[48,53] operator="/"
              left: Literal[48,49] value=1 raw="1"
              right: Identifier[52,53] name="n"
            right: UnaryExpression[58,67] prefix operator="-"
              argument: Identifier[59,67] name="Infinity"
  body[1]: FunctionDeclaration[71,134]
    id: Identifier[80,88] name="shadowed"
    params[0]: Identifier[89,97] name="Infinity"
    params[1]: Identifier[99,100] name="x"
    body: BlockStatement[102,134]
      body: ReturnStatement[105,132]
        argument: BinaryExpression[112,131] operator="==="
          left: BinaryExpression[112,117] operator="/"
            left: Literal[112,113] value=1 raw="1"
            right: Identifier[116,117] name="x"
          right: UnaryExpression[122,131] prefix operator="-"
            argument: Identifier[123,131] name="Infinity"
  body[2]: ExpressionStatement[135,204]
    expression: CallExpression[135,203]
      callee: MemberExpression[135,146]
        object: Identifier[135,142] name="console"
        property: Identifier[143,146] name="log"
      arguments[0]: CallExpression[147,165]
        callee: Identifier[147,161] name="isNegativeZero"
        arguments: UnaryExpression[162,164] prefix operator="-"
          argument: Literal[163,164] value=0 raw="0"
      arguments[1]: CallExpression[167,184]
        callee: Identifier[167,181] name="isNegativeZero"
        arguments: Literal[182,183] value=0 raw="0"
      arguments[2]: CallExpression[186,202]
        callee: Identifier[186,194] name="shadowed"
        arguments[0]: Literal[195,196] value=5 raw="5"
        arguments[1]: Literal[198,201] value=0.2 raw="0.2"
```

## prints {"mode":"beautify"}: code

```
function isNegativeZero(n) {
  return n === 0 && 1 / n === -Infinity;
}
function shadowed(Infinity, x) {
  return 1 / x === -Infinity;
}
console.log(isNegativeZero(-0), isNegativeZero(0), shadowed(5, .2));
```

## prints {"mode":"minify"}: code

```
function isNegativeZero(n){return n===0&&1/n===-Infinity}function shadowed(Infinity,x){return 1/x===-Infinity}console.log(isNegativeZero(-0),isNegativeZero(0),shadowed(5,.2));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function isNegativeZero(n){return n===0&&1/n==-1/0}function shadowed(Infinity,x){return 1/x===-Infinity}console.log(isNegativeZero(-0),isNegativeZero(0),shadowed(5,.2));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function isNegativeZero(n){return n===0&&1/n==-1/0}function shadowed(n,e){return 1/e===-n}console.log(isNegativeZero(-0),isNegativeZero(0),shadowed(5,.2));
```

## prints {"mode":"copy"}: code

```
function isNegativeZero(n) {
	return n === 0 && 1 / n === -Infinity;
}
function shadowed(Infinity, x) {
	return 1 / x === -Infinity;
}
console.log(isNegativeZero(-0), isNegativeZero(0), shadowed(5, 0.2));

```
