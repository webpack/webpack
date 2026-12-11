## tokenizes: tokens

```
name[0,3] [[8,9] name[9,10] ][10,11] =[12,13] [[14,15] num[15,16] ][16,17] ;[17,18] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: VariableDeclaration[0,18] kind="let"
    declarations: VariableDeclarator[8,17]
      id: ArrayPattern[8,11]
        elements: Identifier[9,10] name="a"
      init: ArrayExpression[14,17]
        elements: Literal[15,16] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
let [a] = [1];
```

## prints {"mode":"minify"}: code

```
let[a]=[1];
```

## prints {"mode":"copy"}: code

```
let
    [a] = [1];

```
