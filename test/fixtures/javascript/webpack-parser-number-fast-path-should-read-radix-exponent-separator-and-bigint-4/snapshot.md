## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,11]=1000 end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: VariableDeclaration[0,11] kind="var"
    declarations: VariableDeclarator[4,11]
      id: Identifier[4,5] name="x"
      init: Literal[8,11] value=1000 raw="1e3"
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
var x = 1e3
```
