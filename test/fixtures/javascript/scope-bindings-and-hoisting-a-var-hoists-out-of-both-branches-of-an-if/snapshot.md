## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] {[7,8] var[9,12] name[13,14] ;[14,15] }[16,17] else[18,22] {[23,24] var[25,28] name[29,30] ;[30,31] }[32,33] name[34,35] ;[35,36] name[37,38] ;[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body[0]: IfStatement[0,33]
    test: Identifier[4,5] name="a"
    consequent: BlockStatement[7,17]
      body: VariableDeclaration[9,15] kind="var"
        declarations: VariableDeclarator[13,14]
          id: Identifier[13,14] name="b"
    alternate: BlockStatement[23,33]
      body: VariableDeclaration[25,31] kind="var"
        declarations: VariableDeclarator[29,30]
          id: Identifier[29,30] name="c"
  body[1]: ExpressionStatement[34,36]
    expression: Identifier[34,35] name="b"
  body[2]: ExpressionStatement[37,39]
    expression: Identifier[37,38] name="c"
```

## prints {"mode":"beautify"}: code

```
if (a) {
  var b;
} else {
  var c;
}
b;
c;
```

## prints {"mode":"minify"}: code

```
if(a){var b}else{var c}b;c;
```

## prints {"mode":"copy"}: code

```
if (a) { var b; } else { var c; } b; c;
```
