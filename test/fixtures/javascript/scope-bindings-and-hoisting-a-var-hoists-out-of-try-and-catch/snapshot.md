## tokenizes: tokens

```
try[0,3] {[4,5] name[6,9] name[10,11] ;[11,12] var[13,16] name[17,18] ;[18,19] }[20,21] catch[22,27] {[28,29] name[30,33] name[34,35] ;[35,36] var[37,40] name[41,42] ;[42,43] }[44,45] name[46,47] ;[47,48] name[49,50] ;[50,51] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body[0]: TryStatement[0,45]
    block: BlockStatement[4,21]
      body[0]: VariableDeclaration[6,12] kind="let"
        declarations: VariableDeclarator[10,11]
          id: Identifier[10,11] name="a"
      body[1]: VariableDeclaration[13,19] kind="var"
        declarations: VariableDeclarator[17,18]
          id: Identifier[17,18] name="b"
    handler: CatchClause[22,45]
      body: BlockStatement[28,45]
        body[0]: VariableDeclaration[30,36] kind="let"
          declarations: VariableDeclarator[34,35]
            id: Identifier[34,35] name="c"
        body[1]: VariableDeclaration[37,43] kind="var"
          declarations: VariableDeclarator[41,42]
            id: Identifier[41,42] name="d"
  body[1]: ExpressionStatement[46,48]
    expression: Identifier[46,47] name="b"
  body[2]: ExpressionStatement[49,51]
    expression: Identifier[49,50] name="d"
```

## prints {"mode":"beautify"}: code

```
try {
  let a;
  var b;
} catch {
  let c;
  var d;
}
b;
d;
```

## prints {"mode":"minify"}: code

```
try{let a;var b}catch{let c;var d}b;d;
```

## prints {"mode":"copy"}: code

```
try { let a; var b; } catch { let c; var d; } b; d;
```
