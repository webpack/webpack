## tokenizes: tokens

```
{[0,1] name[2,5] name[6,7] ;[7,8] var[9,12] name[13,14] ;[14,15] }[16,17] name[18,19] ;[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body[0]: BlockStatement[0,17]
    body[0]: VariableDeclaration[2,8] kind="let"
      declarations: VariableDeclarator[6,7]
        id: Identifier[6,7] name="a"
    body[1]: VariableDeclaration[9,15] kind="var"
      declarations: VariableDeclarator[13,14]
        id: Identifier[13,14] name="b"
  body[1]: ExpressionStatement[18,20]
    expression: Identifier[18,19] name="b"
```

## prints {"mode":"beautify"}: code

```
{
  let a;
  var b;
}
b;
```

## prints {"mode":"minify"}: code

```
{let a;var b}b;
```

## prints {"mode":"copy"}: code

```
{ let a; var b; } b;
```
