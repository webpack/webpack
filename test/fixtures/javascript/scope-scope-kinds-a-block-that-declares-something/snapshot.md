## tokenizes: tokens

```
{[0,1] name[2,5] name[6,7] =[8,9] num[10,12] ;[12,13] name[14,15] ;[15,16] }[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: BlockStatement[0,18]
    body[0]: VariableDeclaration[2,13] kind="let"
      declarations: VariableDeclarator[6,12]
        id: Identifier[6,7] name="i"
        init: Literal[10,12] value=20 raw="20"
    body[1]: ExpressionStatement[14,16]
      expression: Identifier[14,15] name="i"
```

## prints {"mode":"beautify"}: code

```
{
  let i = 20;
  i;
}
```

## prints {"mode":"minify"}: code

```
{let i=20;i}
```

## prints {"mode":"copy"}: code

```
{ let i = 20; i; }
```
