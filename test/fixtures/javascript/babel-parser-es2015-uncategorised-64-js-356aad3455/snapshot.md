## tokenizes: tokens

```
const[0,5] [[6,7] name[7,8] ][8,9] =[10,11] [[12,13] ][13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: VariableDeclaration[0,14] kind="const"
    declarations: VariableDeclarator[6,14]
      id: ArrayPattern[6,9]
        elements: Identifier[7,8] name="a"
      init: ArrayExpression[12,14]
```

## prints {"mode":"beautify"}: code

```
const [a] = [];
```

## prints {"mode":"minify"}: code

```
const[a]=[];
```

## prints {"mode":"copy"}: code

```
const [a] = []
```
