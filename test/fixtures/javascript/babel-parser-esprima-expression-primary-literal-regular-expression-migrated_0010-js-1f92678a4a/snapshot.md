## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] regexp[8,15|9,14]=/[\]/]/ end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: VariableDeclaration[0,15] kind="var"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,5] name="x"
      init: Literal[8,15] raw="/[\\]/]/"
```

## prints {"mode":"beautify"}: code

```
var x = /[\]/]/;
```

## prints {"mode":"minify"}: code

```
var x=/[\]/]/;
```

## prints {"mode":"copy"}: code

```
var x = /[\]/]/
```
