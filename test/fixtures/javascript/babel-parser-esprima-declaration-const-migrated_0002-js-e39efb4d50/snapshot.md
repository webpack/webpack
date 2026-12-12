## tokenizes: tokens

```
{[0,1] const[2,7] name[8,9] =[10,11] num[12,14] ,[14,15] name[16,17] =[18,19] num[20,21] ,[21,22] name[23,24] =[25,26] num[27,31] }[32,33] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: BlockStatement[0,33]
    body: VariableDeclaration[2,31] kind="const"
      declarations[0]: VariableDeclarator[8,14]
        id: Identifier[8,9] name="x"
        init: Literal[12,14] value=14 raw="14"
      declarations[1]: VariableDeclarator[16,21]
        id: Identifier[16,17] name="y"
        init: Literal[20,21] value=3 raw="3"
      declarations[2]: VariableDeclarator[23,31]
        id: Identifier[23,24] name="z"
        init: Literal[27,31] value=1977 raw="1977"
```

## prints {"mode":"beautify"}: code

```
{
  const x = 14, y = 3, z = 1977;
}
```

## prints {"mode":"minify"}: code

```
{const x=14,y=3,z=1977}
```

## prints {"mode":"copy"}: code

```
{ const x = 14, y = 3, z = 1977 }

```
