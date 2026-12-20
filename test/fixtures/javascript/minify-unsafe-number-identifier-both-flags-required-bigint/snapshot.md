## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,15] )[15,16] {[16,17] return[17,23] name[24,30] ([30,31] name[31,32] )[32,33] }[33,34] name[34,41] .[41,42] name[42,46] =[46,47] name[47,51] ;[51,52] name[52,59] .[59,60] name[60,63] ([63,64] name[64,68] ([68,69] num[69,71]=1n )[71,72] )[72,73] end=74
```

## parses: tree

```
Program[0,74] sourceType="module"
  body[0]: FunctionDeclaration[0,34]
    id: Identifier[9,13] name="show"
    params: Identifier[14,15] name="x"
    body: BlockStatement[16,34]
      body: ReturnStatement[17,33]
        argument: CallExpression[24,33]
          callee: Identifier[24,30] name="Number"
          arguments: Identifier[31,32] name="x"
  body[1]: ExpressionStatement[34,52]
    expression: AssignmentExpression[34,51] operator="="
      left: MemberExpression[34,46]
        object: Identifier[34,41] name="console"
        property: Identifier[42,46] name="keep"
      right: Identifier[47,51] name="show"
  body[2]: ExpressionStatement[52,73]
    expression: CallExpression[52,73]
      callee: MemberExpression[52,63]
        object: Identifier[52,59] name="console"
        property: Identifier[60,63] name="log"
      arguments: CallExpression[64,72]
        callee: Identifier[64,68] name="show"
        arguments: Literal[69,71] value=1n raw="1n"
```

## prints {"mode":"beautify"}: code

```
function show(x) {
  return Number(x);
}
console.keep = show;
console.log(show(1n));
```

## prints {"mode":"minify"}: code

```
function show(x){return Number(x)}console.keep=show;console.log(show(1n));
```

## prints {"compress":{"defaults":false},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
function show(x){return Number(x)}console.keep=show;console.log(show(1n));
```

## prints {"compress":{"defaults":false,"unsafe":true},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
function show(x){return Number(x)}console.keep=show;console.log(show(1n));
```

## prints {"compress":{"defaults":false,"unsafe_math":true},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
function show(x){return Number(x)}console.keep=show;console.log(show(1n));
```

## prints {"compress":{"defaults":false,"unsafe":true,"unsafe_math":false},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
function show(x){return Number(x)}console.keep=show;console.log(show(1n));
```

## prints {"mode":"copy"}: code

```
function show(x){return Number(x)}console.keep=show;console.log(show(1n))

```
