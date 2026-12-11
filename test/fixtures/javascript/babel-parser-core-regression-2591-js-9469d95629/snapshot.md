## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[17,20] name[21,22] /[25,26] name[26,29] /[29,30] ;[30,31] }[32,33] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: FunctionDeclaration[0,33]
    id: Identifier[9,10] name="x"
    body: BlockStatement[13,33]
      body[0]: VariableDeclaration[17,22] kind="let"
        declarations: VariableDeclarator[21,22]
          id: Identifier[21,22] name="x"
      body[1]: ExpressionStatement[25,31]
        expression: Literal[25,30] raw="/wow/"
```

## prints {"mode":"beautify"}: code

```
function x() {
  let x;
  /wow/;
}
```

## prints {"mode":"minify"}: code

```
function x(){let x;/wow/}
```

## prints {"mode":"copy"}: code

```
function x() {
  let x
  /wow/;
}

```
