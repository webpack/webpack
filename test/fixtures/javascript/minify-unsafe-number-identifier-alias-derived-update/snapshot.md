## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] ++/--[20,22] name[22,23] ;[23,24] return[24,30] name[31,37] ([37,38] name[38,39] )[39,40] }[40,41] name[41,48] .[48,49] name[49,53] =[53,54] name[54,55] ;[55,56] name[56,63] .[63,64] name[64,67] ([67,68] name[68,69] ([69,70] num[70,71] )[71,72] )[72,73] end=74
```

## parses: tree

```
Program[0,74] sourceType="module"
  body[0]: FunctionDeclaration[0,41]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="x"
    body: BlockStatement[13,41]
      body[0]: VariableDeclaration[14,24] kind="var"
        declarations: VariableDeclarator[18,23]
          id: Identifier[18,19] name="y"
          init: UpdateExpression[20,23] prefix operator="++"
            argument: Identifier[22,23] name="x"
      body[1]: ReturnStatement[24,40]
        argument: CallExpression[31,40]
          callee: Identifier[31,37] name="Number"
          arguments: Identifier[38,39] name="y"
  body[1]: ExpressionStatement[41,56]
    expression: AssignmentExpression[41,55] operator="="
      left: MemberExpression[41,53]
        object: Identifier[41,48] name="console"
        property: Identifier[49,53] name="keep"
      right: Identifier[54,55] name="f"
  body[2]: ExpressionStatement[56,73]
    expression: CallExpression[56,73]
      callee: MemberExpression[56,67]
        object: Identifier[56,63] name="console"
        property: Identifier[64,67] name="log"
      arguments: CallExpression[68,72]
        callee: Identifier[68,69] name="f"
        arguments: Literal[70,71] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(x) {
  var y = ++x;
  return Number(y);
}
console.keep = f;
console.log(f(1));
```

## prints {"mode":"minify"}: code

```
function f(x){var y=++x;return Number(y)}console.keep=f;console.log(f(1));
```

## prints {"compress":{"defaults":false,"unsafe":true,"unsafe_math":true,"collapse_vars":true,"reduce_vars":true,"unused":true},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
function f(x){return Number(++x)}console.keep=f;console.log(f(1));
```

## prints {"mode":"copy"}: code

```
function f(x){var y=++x;return Number(y)}console.keep=f;console.log(f(1))

```
