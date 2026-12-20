## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] return[13,19] num[20,21] }[21,22] name[22,29] .[29,30] name[30,33] ([33,34] ([34,35] {[35,36] name[36,37] :[37,38] ([38,39] name[39,40] ([40,41] )[41,42] )[42,43] ,[43,44] name[44,45] :[45,46] num[46,47] }[47,48] )[48,49] .[49,50] name[50,51] )[51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body[0]: FunctionDeclaration[0,22]
    id: Identifier[9,10] name="g"
    body: BlockStatement[12,22]
      body: ReturnStatement[13,21]
        argument: Literal[20,21] value=7 raw="7"
  body[1]: ExpressionStatement[22,52]
    expression: CallExpression[22,52]
      callee: MemberExpression[22,33]
        object: Identifier[22,29] name="console"
        property: Identifier[30,33] name="log"
      arguments: MemberExpression[34,51]
        object: ObjectExpression[35,48]
          properties[0]: Property[36,43] kind="init"
            key: Identifier[36,37] name="a"
            value: CallExpression[39,42]
              callee: Identifier[39,40] name="g"
          properties[1]: Property[44,47] kind="init"
            key: Identifier[44,45] name="b"
            value: Literal[46,47] value=1 raw="1"
        property: Identifier[50,51] name="a"
```

## prints {"mode":"beautify"}: code

```
function g() {
  return 7;
}
console.log({ a: g(), b: 1 }.a);
```

## prints {"mode":"minify"}: code

```
function g(){return 7}console.log({a:g(),b:1}.a);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function g(){return 7}console.log(g());
```

## prints {"mode":"copy"}: code

```
function g(){return 7}console.log(({a:(g()),b:1}).a)
```
