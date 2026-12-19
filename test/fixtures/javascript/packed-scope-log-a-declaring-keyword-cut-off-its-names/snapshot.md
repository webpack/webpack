## tokenizes: tokens

```
export[0,6] name[7,10] name[11,12] =[13,14] num[15,16] ,[16,17] name[18,19] =[20,21] [[22,23] name[23,24] ][24,25] ;[25,26] export[27,33] var[34,37] name[38,39] =[40,41] name[42,43] ;[43,44] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body[0]: ExportNamedDeclaration[0,26]
    declaration: VariableDeclaration[7,26] kind="let"
      declarations[0]: VariableDeclarator[11,16]
        id: Identifier[11,12] name="a"
        init: Literal[15,16] value=1 raw="1"
      declarations[1]: VariableDeclarator[18,25]
        id: Identifier[18,19] name="b"
        init: ArrayExpression[22,25]
          elements: Identifier[23,24] name="c"
  body[1]: ExportNamedDeclaration[27,44]
    declaration: VariableDeclaration[34,44] kind="var"
      declarations: VariableDeclarator[38,43]
        id: Identifier[38,39] name="d"
        init: Identifier[42,43] name="a"
```

## prints {"mode":"beautify"}: code

```
export let a = 1, b = [c];
export var d = a;
```

## prints {"mode":"minify"}: code

```
export let a=1,b=[c];export var d=a;
```

## prints {"mode":"copy"}: code

```
export let a = 1, b = [c];
export var d = a;

```
