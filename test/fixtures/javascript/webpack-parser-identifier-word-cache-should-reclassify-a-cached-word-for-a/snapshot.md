## tokenizes: tokens

```
var[0,3] name[4,12] =[13,14] num[15,16] ;[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: VariableDeclaration[0,17] kind="var"
    declarations: VariableDeclarator[4,16]
      id: Identifier[4,12] name="abstract"
      init: Literal[15,16] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var abstract = 1;
```

## prints {"mode":"minify"}: code

```
var abstract=1;
```
