## tokenizes: tokens

```
var[0,3] [[4,5] name[5,6] ,[6,7] ...[8,11] name[11,12] ][12,13] =[14,15] name[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: VariableDeclaration[0,17] kind="var"
    declarations: VariableDeclarator[4,17]
      id: ArrayPattern[4,13]
        elements[0]: Identifier[5,6] name="a"
        elements[1]: RestElement[8,12]
          argument: Identifier[11,12] name="b"
      init: Identifier[16,17] name="c"
```

## prints {"mode":"beautify"}: code

```
var [a, ...b] = c;
```

## prints {"mode":"minify"}: code

```
var[a,...b]=c;
```

## prints {"mode":"copy"}: code

```
var [a, ...b] = c
```
