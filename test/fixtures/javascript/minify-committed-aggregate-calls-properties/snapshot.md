## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[17,18] return[20,26] name[27,28] +/-[29,30] num[31,32] ;[32,33] }[34,35] name[36,43] .[43,44] name[44,47] ([47,48] name[48,49] .[49,50] name[50,56] ,[56,57] name[58,59] .[59,60] name[60,64] ,[64,65] name[66,67] ([67,68] num[68,69] ,[69,70] [[71,72] ][72,73] )[73,74] ,[74,75] name[76,77] ([77,78] num[78,79] ,[79,80] {[81,82] }[82,83] )[83,84] )[84,85] ;[85,86] end=87
```

## parses: tree

```
Program[0,87] sourceType="module"
  body[0]: FunctionDeclaration[0,35]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[14,15] name="b"
    body: BlockStatement[17,35]
      body: ReturnStatement[20,33]
        argument: BinaryExpression[27,32] operator="+"
          left: Identifier[27,28] name="a"
          right: Literal[31,32] value=1 raw="1"
  body[1]: ExpressionStatement[36,86]
    expression: CallExpression[36,85]
      callee: MemberExpression[36,47]
        object: Identifier[36,43] name="console"
        property: Identifier[44,47] name="log"
      arguments[0]: MemberExpression[48,56]
        object: Identifier[48,49] name="f"
        property: Identifier[50,56] name="length"
      arguments[1]: MemberExpression[58,64]
        object: Identifier[58,59] name="f"
        property: Identifier[60,64] name="name"
      arguments[2]: CallExpression[66,74]
        callee: Identifier[66,67] name="f"
        arguments[0]: Literal[68,69] value=1 raw="1"
        arguments[1]: ArrayExpression[71,73]
      arguments[3]: CallExpression[76,84]
        callee: Identifier[76,77] name="f"
        arguments[0]: Literal[78,79] value=2 raw="2"
        arguments[1]: ObjectExpression[81,83]
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  return a + 1;
}
console.log(f.length, f.name, f(1, []), f(2, {}));
```

## prints {"mode":"minify"}: code

```
function f(a,b){return a+1}console.log(f.length,f.name,f(1,[]),f(2,{}));
```

## prints {"mode":"minify","sourceType":"script","module":false,"mangle":false,"compress":{"toplevel":true,"keep_fargs":true,"keep_fnames":true}}: code

```
function f(a,b){return a+1}console.log(2,f.name,f(1),f(2));
```

## prints {"mode":"minify","sourceType":"module","module":false,"mangle":false,"compress":{"toplevel":true,"keep_fargs":true,"keep_fnames":true}}: code

```
function f(a,b){return a+1}console.log(2,f.name,f(1),f(2));
```

## prints {"mode":"copy"}: code

```
function f(a, b) {
	return a + 1;
}
console.log(f.length, f.name, f(1, []), f(2, {}));

```
