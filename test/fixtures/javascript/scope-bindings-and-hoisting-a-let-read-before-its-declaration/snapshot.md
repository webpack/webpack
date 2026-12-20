## tokenizes: tokens

```
{[0,1] name[2,3] ;[3,4] name[5,8] name[9,10] =[11,12] num[13,15] ;[15,16] name[17,18] ;[18,19] }[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: BlockStatement[0,21]
    body[0]: ExpressionStatement[2,4]
      expression: Identifier[2,3] name="i"
    body[1]: VariableDeclaration[5,16] kind="let"
      declarations: VariableDeclarator[9,15]
        id: Identifier[9,10] name="i"
        init: Literal[13,15] value=20 raw="20"
    body[2]: ExpressionStatement[17,19]
      expression: Identifier[17,18] name="i"
```

## prints {"mode":"beautify"}: code

```
{
  i;
  let i = 20;
  i;
}
```

## prints {"mode":"minify"}: code

```
{i;let i=20;i}
```

## prints {"mode":"copy"}: code

```
{ i; let i = 20; i; }
```
