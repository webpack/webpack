## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] }[14,15] name[16,17] .[17,18] name[18,19] ;[19,20] name[21,28] .[28,29] name[29,32] ([32,33] string[33,39|34,38]="done" )[39,40] ;[40,41] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body[0]: FunctionDeclaration[0,15]
    id: Identifier[9,10] name="a"
    body: BlockStatement[13,15]
  body[1]: ExpressionStatement[16,20]
    expression: MemberExpression[16,19]
      object: Identifier[16,17] name="a"
      property: Identifier[18,19] name="b"
  body[2]: ExpressionStatement[21,41]
    expression: CallExpression[21,40]
      callee: MemberExpression[21,32]
        object: Identifier[21,28] name="console"
        property: Identifier[29,32] name="log"
      arguments: Literal[33,39] value="done" raw="\"done\""
```

## prints {"mode":"beautify"}: code

```
function a() {}
a.b;
console.log("done");
```

## prints {"mode":"minify"}: code

```
function a(){}a.b;console.log("done");
```

## prints {"mode":"minify","compress":{"toplevel":true},"ecma":2020,"mangle":false}: code

```
console.log(`done`);
```

## prints {"mode":"copy"}: code

```
function a() {}
a.b;
console.log("done");

```
