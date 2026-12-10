## tokenizes: tokens

```
export[0,6] var[7,10] [[11,12] name[12,13] =[14,15] num[16,17] ,[17,18] [[19,20] name[20,21] ][21,22] ][22,23] =[24,25] name[26,27] ;[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ExportNamedDeclaration[0,28]
    declaration: VariableDeclaration[7,28] kind="var"
      declarations: VariableDeclarator[11,27]
        id: ArrayPattern[11,23]
          elements[0]: AssignmentPattern[12,17]
            left: Identifier[12,13] name="a"
            right: Literal[16,17] value=1 raw="1"
          elements[1]: ArrayPattern[19,22]
            elements: Identifier[20,21] name="b"
        init: Identifier[26,27] name="c"
```

## prints {"mode":"beautify"}: code

```
export var [a = 1, [b]] = c;
```

## prints {"mode":"minify"}: code

```
export var[a=1,[b]]=c;
```
