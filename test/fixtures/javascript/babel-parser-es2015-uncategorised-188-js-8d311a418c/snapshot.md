## tokenizes: tokens

```
var[0,3] [[4,5] ...[5,8] name[8,9] ][9,10] =[11,12] name[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,14]
      id: ArrayPattern[4,10]
        elements: RestElement[5,9]
          argument: Identifier[8,9] name="a"
      init: Identifier[13,14] name="b"
```

## prints {"mode":"beautify"}: code

```
var [...a] = b;
```

## prints {"mode":"minify"}: code

```
var[...a]=b;
```

## prints {"mode":"copy"}: code

```
var [...a] = b
```
