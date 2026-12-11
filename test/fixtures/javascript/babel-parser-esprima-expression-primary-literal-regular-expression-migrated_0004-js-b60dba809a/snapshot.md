## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] regexp[8,16|9,14|15,16]=/[a-z]/u end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[4,16]
      id: Identifier[4,5] name="x"
      init: Literal[8,16] raw="/[a-z]/u"
```

## prints {"mode":"beautify"}: code

```
var x = /[a-z]/u;
```

## prints {"mode":"minify"}: code

```
var x=/[a-z]/u;
```

## prints {"mode":"copy"}: code

```
var x = /[a-z]/u
```
