## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,14]=5n end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,5] name="x"
      init: Literal[8,14] value=5n raw="0b101n"
```

## prints {"mode":"beautify"}: code

```
var x = 0b101n;
```

## prints {"mode":"minify"}: code

```
var x=0b101n;
```

## prints {"mode":"copy"}: code

```
var x = 0b101n
```
