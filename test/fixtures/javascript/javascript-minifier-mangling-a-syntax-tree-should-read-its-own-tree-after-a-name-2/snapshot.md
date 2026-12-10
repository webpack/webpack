## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="other"
      init: Literal[12,13] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var other = 1;
```

## prints {"mode":"minify"}: code

```
var other=1;
```
