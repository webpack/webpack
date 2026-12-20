## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,13]=5 end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,5] name="x"
      init: Literal[8,13] value=5 raw="0b101"
```

## prints {"mode":"beautify"}: code

```
var x = 5;
```

## prints {"mode":"minify"}: code

```
var x=5;
```

## prints {"mode":"copy"}: code

```
var x = 0b101
```
