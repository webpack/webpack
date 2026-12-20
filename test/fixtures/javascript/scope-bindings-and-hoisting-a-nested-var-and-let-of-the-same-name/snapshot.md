## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] {[15,16] name[17,20] name[21,22] ;[22,23] var[24,27] name[28,30] ;[30,31] {[32,33] name[34,37] name[38,39] ;[39,40] var[41,44] name[45,47] ;[47,48] }[49,50] }[51,52] return[53,59] name[60,62] +/-[63,64] name[65,67] ;[67,68] }[69,70] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body: FunctionDeclaration[0,70]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,70]
      body[0]: BlockStatement[15,52]
        body[0]: VariableDeclaration[17,23] kind="let"
          declarations: VariableDeclarator[21,22]
            id: Identifier[21,22] name="a"
        body[1]: VariableDeclaration[24,31] kind="var"
          declarations: VariableDeclarator[28,30]
            id: Identifier[28,30] name="a2"
        body[2]: BlockStatement[32,50]
          body[0]: VariableDeclaration[34,40] kind="let"
            declarations: VariableDeclarator[38,39]
              id: Identifier[38,39] name="b"
          body[1]: VariableDeclaration[41,48] kind="var"
            declarations: VariableDeclarator[45,47]
              id: Identifier[45,47] name="b2"
      body[1]: ReturnStatement[53,68]
        argument: BinaryExpression[60,67] operator="+"
          left: Identifier[60,62] name="a2"
          right: Identifier[65,67] name="b2"
```

## prints {"mode":"beautify"}: code

```
function f() {
  {
    let a;
    var a2;
    {
      let b;
      var b2;
    }
  }
  return a2 + b2;
}
```

## prints {"mode":"minify"}: code

```
function f(){{let a;var a2;{let b;var b2}}return a2+b2}
```

## prints {"mode":"copy"}: code

```
function f() { { let a; var a2; { let b; var b2; } } return a2 + b2; }
```
