## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] null[8,12] ;[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,5] name="a"
      init: Literal[8,12] raw="null"
```

## prints {"mode":"beautify"}: code

```
var a = null;
```

## prints {"mode":"minify"}: code

```
var a=null;
```

## prints {"mode":"copy"}: code

```
var a = null;

```
