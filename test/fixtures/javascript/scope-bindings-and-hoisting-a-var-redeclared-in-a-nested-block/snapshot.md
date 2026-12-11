## tokenizes: tokens

```
var[0,3] name[4,5] ;[5,6] {[7,8] var[9,12] name[13,14] ;[14,15] }[16,17] name[18,19] ;[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="var"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: BlockStatement[7,17]
    body: VariableDeclaration[9,15] kind="var"
      declarations: VariableDeclarator[13,14]
        id: Identifier[13,14] name="a"
  body[2]: ExpressionStatement[18,20]
    expression: Identifier[18,19] name="a"
```

## prints {"mode":"beautify"}: code

```
var a;
{
  var a;
}
a;
```

## prints {"mode":"minify"}: code

```
var a;{var a}a;
```

## prints {"mode":"copy"}: code

```
var a; { var a; } a;
```
