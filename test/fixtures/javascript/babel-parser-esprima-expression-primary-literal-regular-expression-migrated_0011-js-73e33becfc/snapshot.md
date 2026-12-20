## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] regexp[8,18|9,17]=/foo\/bar/ end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: VariableDeclaration[0,18] kind="var"
    declarations: VariableDeclarator[4,18]
      id: Identifier[4,5] name="x"
      init: Literal[8,18] raw="/foo\\/bar/"
```

## prints {"mode":"beautify"}: code

```
var x = /foo\/bar/;
```

## prints {"mode":"minify"}: code

```
var x=/foo\/bar/;
```

## prints {"mode":"copy"}: code

```
var x = /foo\/bar/
```
