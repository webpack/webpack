## tokenizes: tokens

```
var[0,3] [[4,5] ][5,6] =[7,8] num[9,10] ;[10,11] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: VariableDeclaration[0,11] kind="var"
    declarations: VariableDeclarator[4,10]
      id: ArrayPattern[4,6]
      init: Literal[9,10] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
var [] = 0;
```

## prints {"mode":"minify"}: code

```
var[]=0;
```

## prints {"mode":"copy"}: code

```
var [] = 0;

```
