## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,13]=1000 end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,5] name="x"
      init: Literal[8,13] value=1000 raw="1_000"
```

## prints {"mode":"beautify"}: code

```
var x = 1e3;
```

## prints {"mode":"minify"}: code

```
var x=1e3;
```

## prints {"mode":"copy"}: code

```
var x = 1_000
```
