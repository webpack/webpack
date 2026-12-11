## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,10]=1 end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,10]
      id: Identifier[4,5] name="x"
      init: Literal[8,10] value=1 raw="1."
```

## prints {"mode":"beautify"}: code

```
var x = 1;
```

## prints {"mode":"minify"}: code

```
var x=1;
```

## prints {"mode":"copy"}: code

```
var x = 1.
```
