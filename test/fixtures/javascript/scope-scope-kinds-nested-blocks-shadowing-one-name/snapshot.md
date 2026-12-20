## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] {[7,8] name[9,12] name[13,14] ;[14,15] {[16,17] name[18,21] name[22,23] ;[23,24] name[25,26] ;[26,27] }[28,29] name[30,31] ;[31,32] }[33,34] name[35,36] ;[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="x"
  body[1]: BlockStatement[7,34]
    body[0]: VariableDeclaration[9,15] kind="let"
      declarations: VariableDeclarator[13,14]
        id: Identifier[13,14] name="x"
    body[1]: BlockStatement[16,29]
      body[0]: VariableDeclaration[18,24] kind="let"
        declarations: VariableDeclarator[22,23]
          id: Identifier[22,23] name="x"
      body[1]: ExpressionStatement[25,27]
        expression: Identifier[25,26] name="x"
    body[2]: ExpressionStatement[30,32]
      expression: Identifier[30,31] name="x"
  body[2]: ExpressionStatement[35,37]
    expression: Identifier[35,36] name="x"
```

## prints {"mode":"beautify"}: code

```
let x;
{
  let x;
  {
    let x;
    x;
  }
  x;
}
x;
```

## prints {"mode":"minify"}: code

```
let x;{let x;{let x;x}x}x;
```

## prints {"mode":"copy"}: code

```
let x; { let x; { let x; x; } x; } x;
```
