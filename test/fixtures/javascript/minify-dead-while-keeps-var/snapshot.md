## tokenizes: tokens

```
while[0,5] ([5,6] false[6,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] num[19,20] }[20,21] name[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body[0]: WhileStatement[0,21]
    test: Literal[6,11] value=false raw="false"
    body: BlockStatement[12,21]
      body: VariableDeclaration[13,20] kind="var"
        declarations: VariableDeclarator[17,20]
          id: Identifier[17,18] name="x"
          init: Literal[19,20] value=1 raw="1"
  body[1]: ExpressionStatement[21,22]
    expression: Identifier[21,22] name="x"
```

## prints {"mode":"beautify"}: code

```
while (false) {
  var x = 1;
}
x;
```

## prints {"mode":"minify"}: code

```
while(false){var x=1}x;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var x;
```

## prints {"mode":"copy"}: code

```
while(false){var x=1}x

```
