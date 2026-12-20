## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,10] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,10]
      id: Identifier[4,5] name="x"
      init: Literal[8,10] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
var x = 42;
```

## prints {"mode":"minify"}: code

```
var x=42;
```

## prints {"mode":"copy"}: code

```
var x = 42

```
