## tokenizes: tokens

```
var[0,3] name[4,16] =[17,18] num[19,20] ;[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: VariableDeclaration[0,21] kind="var"
    declarations: VariableDeclarator[4,20]
      id: Identifier[4,16] name="synchronized"
      init: Literal[19,20] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var synchronized = 1;
```

## prints {"mode":"minify"}: code

```
var synchronized=1;
```
