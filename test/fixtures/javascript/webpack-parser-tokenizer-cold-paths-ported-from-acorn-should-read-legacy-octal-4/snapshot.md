## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,14]=150 end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,5] name="x"
      init: Literal[8,14] value=150 raw="1.5e+2"
```

## prints {"mode":"beautify"}: code

```
var x = 150;
```

## prints {"mode":"minify"}: code

```
var x=150;
```

## prints {"mode":"copy"}: code

```
var x = 1.5e+2
```
