## tokenizes: tokens

```
{[0,1] name[2,5] name[6,7] ;[7,8] name[9,10] ;[10,11] }[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: BlockStatement[0,13]
    body[0]: VariableDeclaration[2,8] kind="let"
      declarations: VariableDeclarator[6,7]
        id: Identifier[6,7] name="a"
    body[1]: ExpressionStatement[9,11]
      expression: Identifier[9,10] name="a"
```

## prints {"mode":"beautify"}: code

```
{
  let a;
  a;
}
```

## prints {"mode":"minify"}: code

```
{let a;a}
```

## prints {"mode":"copy"}: code

```
{ let a; a; }
```
