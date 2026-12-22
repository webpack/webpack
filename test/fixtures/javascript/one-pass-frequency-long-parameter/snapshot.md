## tokenizes: tokens

```
function[0,8] name[9,18] ([18,19] name[19,27] )[27,28] {[29,30] return[32,38] name[39,47] +/-[48,49] name[50,58] +/-[59,60] num[61,62] ;[62,63] }[64,65] name[66,73] .[73,74] name[74,77] ([77,78] name[78,87] ([87,88] num[88,89] )[89,90] )[90,91] ;[91,92] end=93
```

## parses: tree

```
Program[0,93] sourceType="module"
  body[0]: FunctionDeclaration[0,65]
    id: Identifier[9,18] name="calculate"
    params: Identifier[19,27] name="zzzzzzzz"
    body: BlockStatement[29,65]
      body: ReturnStatement[32,63]
        argument: BinaryExpression[39,62] operator="+"
          left: BinaryExpression[39,58] operator="+"
            left: Identifier[39,47] name="zzzzzzzz"
            right: Identifier[50,58] name="zzzzzzzz"
          right: Literal[61,62] value=2 raw="2"
  body[1]: ExpressionStatement[66,92]
    expression: CallExpression[66,91]
      callee: MemberExpression[66,77]
        object: Identifier[66,73] name="console"
        property: Identifier[74,77] name="log"
      arguments: CallExpression[78,90]
        callee: Identifier[78,87] name="calculate"
        arguments: Literal[88,89] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
function calculate(zzzzzzzz) {
  return zzzzzzzz + zzzzzzzz + 2;
}
console.log(calculate(3));
```

## prints {"mode":"minify"}: code

```
function calculate(zzzzzzzz){return zzzzzzzz+zzzzzzzz+2}console.log(calculate(3));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true}: code

```
function calculate(c){return c+c+2}console.log(calculate(3));
```

## prints {"mode":"copy"}: code

```
function calculate(zzzzzzzz) {
	return zzzzzzzz + zzzzzzzz + 2;
}
console.log(calculate(3));

```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":{"nthIdentifier":{"fixture":"customNames"}}}: code

```
function calculate(custom0){return custom0+custom0+2}console.log(calculate(3));
```
