## tokenizes: tokens

```
var[0,3] name[4,5] ;[5,6] var[7,10] name[11,12] ;[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="var"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="x"
  body[1]: VariableDeclaration[7,13] kind="var"
    declarations: VariableDeclarator[11,12]
      id: Identifier[11,12] name="x"
```

## prints {"mode":"beautify"}: code

```
var x;
var x;
```

## prints {"mode":"minify"}: code

```
var x;var x;
```

## prints {"mode":"copy"}: code

```
var x; var x;
```
