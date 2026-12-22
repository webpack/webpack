## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="a"
      init: Literal[8,9] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var a = 1;
```

## prints {"mode":"minify"}: code

```
var a=1;
```

## prints {"print":"jsMinify","minimizer":{"asset":"a.js"}}: code

```
var a=1;
```
