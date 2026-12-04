## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] regexp[8,21|9,19|20,21]=/=([^=\s])+/g end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: VariableDeclaration[0,21] kind="var"
    declarations: VariableDeclarator[4,21]
      id: Identifier[4,5] name="x"
      init: Literal[8,21] raw="/=([^=\\s])+/g"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
var x=/=([^=\s])+/g;
```
