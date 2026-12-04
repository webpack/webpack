## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] num[10,12] ;[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="_𐒦"
      init: Literal[10,12] value=10 raw="10"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
var _𐒦=10;
```
