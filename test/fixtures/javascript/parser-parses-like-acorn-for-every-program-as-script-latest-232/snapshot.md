## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] name[8,9] ,[9,10] name[11,12] =[13,14] name[15,16] ;[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: VariableDeclaration[0,17] kind="var"
    declarations[0]: VariableDeclarator[4,9]
      id: Identifier[4,5] name="a"
      init: Identifier[8,9] name="b"
    declarations[1]: VariableDeclarator[11,16]
      id: Identifier[11,12] name="c"
      init: Identifier[15,16] name="d"
```

## prints {"mode":"beautify"}: code

```
var a = b, c = d;
```

## prints {"mode":"minify"}: code

```
var a=b,c=d;
```
