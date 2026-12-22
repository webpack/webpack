## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[17,18] return[20,26] name[27,28] +/-[29,30] num[31,32] ;[32,33] }[34,35] name[36,43] .[43,44] name[44,47] ([47,48] name[48,49] ([49,50] ([50,51] name[51,58] .[58,59] name[59,62] ([62,63] string[63,70|64,69]="first" )[70,71] ,[71,72] num[73,74] )[74,75] ,[75,76] [[77,78] ][78,79] )[79,80] ,[80,81] name[82,83] ([83,84] num[84,85] ,[85,86] {[87,88] }[88,89] )[89,90] )[90,91] ;[91,92] end=93
```

## parses: tree

```
Program[0,93] sourceType="module"
  body[0]: FunctionDeclaration[0,35]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[14,15] name="b"
    body: BlockStatement[17,35]
      body: ReturnStatement[20,33]
        argument: BinaryExpression[27,32] operator="+"
          left: Identifier[27,28] name="a"
          right: Literal[31,32] value=1 raw="1"
  body[1]: ExpressionStatement[36,92]
    expression: CallExpression[36,91]
      callee: MemberExpression[36,47]
        object: Identifier[36,43] name="console"
        property: Identifier[44,47] name="log"
      arguments[0]: CallExpression[48,80]
        callee: Identifier[48,49] name="f"
        arguments[0]: SequenceExpression[51,74]
          expressions[0]: CallExpression[51,71]
            callee: MemberExpression[51,62]
              object: Identifier[51,58] name="console"
              property: Identifier[59,62] name="log"
            arguments: Literal[63,70] value="first" raw="\"first\""
          expressions[1]: Literal[73,74] value=1 raw="1"
        arguments[1]: ArrayExpression[77,79]
      arguments[1]: CallExpression[82,90]
        callee: Identifier[82,83] name="f"
        arguments[0]: Literal[84,85] value=2 raw="2"
        arguments[1]: ObjectExpression[87,89]
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  return a + 1;
}
console.log(f((console.log("first"), 1), []), f(2, {}));
```

## prints {"mode":"minify"}: code

```
function f(a,b){return a+1}console.log(f((console.log("first"),1),[]),f(2,{}));
```

## prints {"mode":"minify","sourceType":"script","module":false,"mangle":false,"compress":{"toplevel":true,"keep_fargs":true,"keep_fnames":true}}: code

```
function f(a,b){return a+1}console.log(f((console.log("first"),1)),f(2));
```

## prints {"mode":"minify","sourceType":"module","module":false,"mangle":false,"compress":{"toplevel":true,"keep_fargs":true,"keep_fnames":true}}: code

```
function f(a,b){return a+1}console.log(f((console.log("first"),1)),f(2));
```

## prints {"mode":"copy"}: code

```
function f(a, b) {
	return a + 1;
}
console.log(f((console.log("first"), 1), []), f(2, {}));

```
