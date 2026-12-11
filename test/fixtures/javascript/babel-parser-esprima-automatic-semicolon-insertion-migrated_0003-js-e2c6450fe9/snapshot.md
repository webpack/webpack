## tokenizes: tokens

```
{[0,1] var[2,5] name[6,7] =[8,9] num[10,12] ,[12,13] name[14,15] =[16,17] num[18,19] name[20,21] ;[21,22] }[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: BlockStatement[0,24]
    body[0]: VariableDeclaration[2,19] kind="var"
      declarations[0]: VariableDeclarator[6,12]
        id: Identifier[6,7] name="x"
        init: Literal[10,12] value=14 raw="14"
      declarations[1]: VariableDeclarator[14,19]
        id: Identifier[14,15] name="y"
        init: Literal[18,19] value=3 raw="3"
    body[1]: ExpressionStatement[20,22]
      expression: Identifier[20,21] name="z"
```

## prints {"mode":"beautify"}: code

```
{
  var x = 14, y = 3;
  z;
}
```

## prints {"mode":"minify"}: code

```
{var x=14,y=3;z}
```

## prints {"mode":"copy"}: code

```
{ var x = 14, y = 3
z; }

```
