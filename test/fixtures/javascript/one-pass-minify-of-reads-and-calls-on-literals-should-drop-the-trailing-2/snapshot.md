## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] name[23,24] }[24,25] name[25,32] .[32,33] name[33,36] ([36,37] name[37,38] .[38,39] name[39,45] )[45,46] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body[0]: FunctionDeclaration[0,25]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,25]
      body: ReturnStatement[16,24]
        argument: Identifier[23,24] name="a"
  body[1]: ExpressionStatement[25,46]
    expression: CallExpression[25,46]
      callee: MemberExpression[25,36]
        object: Identifier[25,32] name="console"
        property: Identifier[33,36] name="log"
      arguments: MemberExpression[37,45]
        object: Identifier[37,38] name="f"
        property: Identifier[39,45] name="length"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  return a;
}
console.log(f.length);
```

## prints {"mode":"minify"}: code

```
function f(a,b){return a}console.log(f.length);
```

## prints {"mode":"copy"}: code

```
function f(a,b){return a}console.log(f.length)
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(a,b){return a}console.log(2);
```
