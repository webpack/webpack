## tokenizes: tokens

```
function[0,8] name[9,27] ([27,28] name[28,33] ,[33,34] name[35,41] )[41,42] {[43,44] return[46,52] ([53,54] ([54,55] )[55,56] =>[57,59] name[60,68] )[68,69] ([69,70] name[70,75] ([75,76] )[76,77] ,[77,78] name[79,85] ([85,86] )[86,87] )[87,88] ;[88,89] }[90,91] function[92,100] name[101,118] ([118,119] name[119,124] )[124,125] {[126,127] return[129,135] ([136,137] ([137,138] )[138,139] =>[140,142] name[143,151] )[151,152] ([152,153] name[153,158] ([158,159] )[159,160] )[160,161] ([161,162] )[162,163] ;[163,164] }[165,166] function[167,175] name[176,190] ([190,191] name[191,197] )[197,198] {[199,200] return[202,208] ([209,210] ([210,211] )[211,212] =>[213,215] name[216,224] )[224,225] ([225,226] ...[226,229] name[229,235] )[235,236] ;[236,237] }[238,239] end=240
```

## parses: tree

```
Program[0,240] sourceType="module"
  body[0]: FunctionDeclaration[0,91]
    id: Identifier[9,27] name="readAfterArguments"
    params[0]: Identifier[28,33] name="first"
    params[1]: Identifier[35,41] name="second"
    body: BlockStatement[43,91]
      body: ReturnStatement[46,89]
        argument: CallExpression[53,88]
          callee: ArrowFunctionExpression[54,68] expression
            body: Identifier[60,68] name="external"
          arguments[0]: CallExpression[70,77]
            callee: Identifier[70,75] name="first"
          arguments[1]: CallExpression[79,87]
            callee: Identifier[79,85] name="second"
  body[1]: FunctionDeclaration[92,166]
    id: Identifier[101,118] name="callAfterArgument"
    params: Identifier[119,124] name="first"
    body: BlockStatement[126,166]
      body: ReturnStatement[129,164]
        argument: CallExpression[136,163]
          callee: CallExpression[136,161]
            callee: ArrowFunctionExpression[137,151] expression
              body: Identifier[143,151] name="external"
            arguments: CallExpression[153,160]
              callee: Identifier[153,158] name="first"
  body[2]: FunctionDeclaration[167,239]
    id: Identifier[176,190] name="spreadArgument"
    params: Identifier[191,197] name="values"
    body: BlockStatement[199,239]
      body: ReturnStatement[202,237]
        argument: CallExpression[209,236]
          callee: ArrowFunctionExpression[210,224] expression
            body: Identifier[216,224] name="external"
          arguments: SpreadElement[226,235]
            argument: Identifier[229,235] name="values"
```

## prints {"mode":"beautify"}: code

```
function readAfterArguments(first, second) {
  return (() => external)(first(), second());
}
function callAfterArgument(first) {
  return (() => external)(first())();
}
function spreadArgument(values) {
  return (() => external)(...values);
}
```

## prints {"mode":"minify"}: code

```
function readAfterArguments(first,second){return(()=>external)(first(),second())}function callAfterArgument(first){return(()=>external)(first())()}function spreadArgument(values){return(()=>external)(...values)}
```

## prints {"mode":"minify","ecma":2020,"compress":{"ecma":2020},"mangle":false}: code

```
function readAfterArguments(first,second){return(()=>external)(first(),second())}function callAfterArgument(first){return(()=>external)(first())()}function spreadArgument(values){return(()=>external)(...values)}
```

## prints {"mode":"minify","ecma":2020,"compress":{"ecma":2020,"inline":false},"mangle":false}: code

```
function readAfterArguments(first,second){return(()=>external)(first(),second())}function callAfterArgument(first){return(()=>external)(first())()}function spreadArgument(values){return(()=>external)(...values)}
```

## prints {"mode":"minify","ecma":2020,"compress":{"ecma":2020,"sequences":false},"mangle":false}: code

```
function readAfterArguments(first,second){return(()=>external)(first(),second())}function callAfterArgument(first){return(()=>external)(first())()}function spreadArgument(values){return(()=>external)(...values)}
```

## prints {"mode":"copy"}: code

```
function readAfterArguments(first, second) {
	return (() => external)(first(), second());
}
function callAfterArgument(first) {
	return (() => external)(first())();
}
function spreadArgument(values) {
	return (() => external)(...values);
}

```
