## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] regexp[8,17|9,15|16,17]=/[P QR]/i end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: VariableDeclaration[0,17] kind="var"
    declarations: VariableDeclarator[4,17]
      id: Identifier[4,5] name="x"
      init: Literal[8,17] raw="/[P QR]/i"
```

## prints {"mode":"beautify"}: code

```
var x = /[P QR]/i;
```

## prints {"mode":"minify"}: code

```
var x=/[P QR]/i;
```

## prints {"mode":"copy"}: code

```
var x = /[P QR]/i
```
