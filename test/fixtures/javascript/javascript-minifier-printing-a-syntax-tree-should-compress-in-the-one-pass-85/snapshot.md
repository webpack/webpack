## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] return[13,19] num[20,21] }[21,22] name[22,29] .[29,30] name[30,33] ([33,34] name[34,35] ([35,36] )[36,37] )[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body[0]: FunctionDeclaration[0,22]
    id: Identifier[9,10] name="c"
    body: BlockStatement[12,22]
      body: ReturnStatement[13,21]
        argument: Literal[20,21] value=1 raw="1"
  body[1]: ExpressionStatement[22,38]
    expression: CallExpression[22,38]
      callee: MemberExpression[22,33]
        object: Identifier[22,29] name="console"
        property: Identifier[30,33] name="log"
      arguments: CallExpression[34,37]
        callee: Identifier[34,35] name="c"
```

## prints {"mode":"beautify"}: code

```
function c() {
  return 1;
}
console.log(c());
```

## prints {"mode":"minify"}: code

```
function c(){return 1}console.log(c());
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function c(){return 1}console.log(c());
```

## prints {"mode":"minify","compress":{"toplevel":true,"top_retain":["c"]},"mangle":{"toplevel":true}}: code

```
function c(){return 1}console.log(c());
```

## prints {"mode":"copy"}: code

```
function c(){return 1}console.log(c())
```
