## tokenizes: tokens

```
name[0,3] [[4,5] name[5,6] ,[6,7] ][7,8] =[9,10] [[11,12] num[12,13] ][13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: VariableDeclaration[0,14] kind="let"
    declarations: VariableDeclarator[4,14]
      id: ArrayPattern[4,8]
        elements: Identifier[5,6] name="x"
      init: ArrayExpression[11,14]
        elements: Literal[12,13] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
let [x] = [1];
```

## prints {"mode":"minify"}: code

```
let[x]=[1];
```

## prints {"mode":"copy"}: code

```
let [x,] = [1]
```
