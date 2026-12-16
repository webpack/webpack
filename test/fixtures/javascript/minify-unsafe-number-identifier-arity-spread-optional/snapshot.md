## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] name[14,21] .[21,22] name[22,25] ([25,26] name[26,32] ([32,33] name[33,34] ,[34,35] num[35,36] )[36,37] ,[37,38] name[38,44] ([44,45] ...[45,48] [[48,49] name[49,50] ][50,51] )[51,52] ,[52,53] name[53,59] ?.[59,61] ([61,62] name[62,63] )[63,64] )[64,65] }[65,66] name[66,73] .[73,74] name[74,78] =[78,79] name[79,80] ;[80,81] name[81,82] ([82,83] num[83,84] )[84,85] end=86
```

## parses: tree

```
Program[0,86] sourceType="module"
  body[0]: FunctionDeclaration[0,66]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="x"
    body: BlockStatement[13,66]
      body: ExpressionStatement[14,65]
        expression: CallExpression[14,65]
          callee: MemberExpression[14,25]
            object: Identifier[14,21] name="console"
            property: Identifier[22,25] name="log"
          arguments[0]: CallExpression[26,37]
            callee: Identifier[26,32] name="Number"
            arguments[0]: Identifier[33,34] name="x"
            arguments[1]: Literal[35,36] value=3 raw="3"
          arguments[1]: CallExpression[38,52]
            callee: Identifier[38,44] name="Number"
            arguments: SpreadElement[45,51]
              argument: ArrayExpression[48,51]
                elements: Identifier[49,50] name="x"
          arguments[2]: ChainExpression[53,64]
            expression: CallExpression[53,64] optional
              callee: Identifier[53,59] name="Number"
              arguments: Identifier[62,63] name="x"
  body[1]: ExpressionStatement[66,81]
    expression: AssignmentExpression[66,80] operator="="
      left: MemberExpression[66,78]
        object: Identifier[66,73] name="console"
        property: Identifier[74,78] name="keep"
      right: Identifier[79,80] name="f"
  body[2]: ExpressionStatement[81,85]
    expression: CallExpression[81,85]
      callee: Identifier[81,82] name="f"
      arguments: Literal[83,84] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f(x) {
  console.log(Number(x, 3), Number(...[x]), Number?.(x));
}
console.keep = f;
f(2);
```

## prints {"mode":"minify"}: code

```
function f(x){console.log(Number(x,3),Number(...[x]),Number?.(x))}console.keep=f;f(2);
```

## prints {"compress":{"defaults":false,"unsafe":true,"unsafe_math":true},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
function f(x){console.log(Number(x,3),+x,Number?.(x))}console.keep=f;f(2);
```

## prints {"mode":"copy"}: code

```
function f(x){console.log(Number(x,3),Number(...[x]),Number?.(x))}console.keep=f;f(2)

```
