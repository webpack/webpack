## tokenizes: tokens

```
{[0,1] name[2,5] name[6,7] =[8,9] num[10,12] ,[12,13] name[14,15] =[16,17] num[18,19] ,[19,20] name[21,22] =[23,24] num[25,29] }[30,31] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: BlockStatement[0,31]
    body: VariableDeclaration[2,29] kind="let"
      declarations[0]: VariableDeclarator[6,12]
        id: Identifier[6,7] name="x"
        init: Literal[10,12] value=14 raw="14"
      declarations[1]: VariableDeclarator[14,19]
        id: Identifier[14,15] name="y"
        init: Literal[18,19] value=3 raw="3"
      declarations[2]: VariableDeclarator[21,29]
        id: Identifier[21,22] name="z"
        init: Literal[25,29] value=1977 raw="1977"
```

## prints {"mode":"beautify"}: code

```
{
  let x = 14, y = 3, z = 1977;
}
```

## prints {"mode":"minify"}: code

```
{let x=14,y=3,z=1977}
```

## prints {"mode":"copy"}: code

```
{ let x = 14, y = 3, z = 1977 }

```
