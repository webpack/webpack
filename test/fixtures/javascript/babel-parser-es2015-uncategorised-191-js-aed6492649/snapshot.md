## tokenizes: tokens

```
var[0,3] [[4,5] name[5,6] ,[6,7] ...[8,11] [[11,12] name[12,13] ,[13,14] name[15,16] ][16,17] ][17,18] =[19,20] name[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: VariableDeclaration[0,22] kind="var"
    declarations: VariableDeclarator[4,22]
      id: ArrayPattern[4,18]
        elements[0]: Identifier[5,6] name="a"
        elements[1]: RestElement[8,17]
          argument: ArrayPattern[11,17]
            elements[0]: Identifier[12,13] name="b"
            elements[1]: Identifier[15,16] name="c"
      init: Identifier[21,22] name="d"
```

## prints {"mode":"beautify"}: code

```
var [a, ...[b, c]] = d;
```

## prints {"mode":"minify"}: code

```
var[a,...[b,c]]=d;
```

## prints {"mode":"copy"}: code

```
var [a, ...[b, c]] = d
```
