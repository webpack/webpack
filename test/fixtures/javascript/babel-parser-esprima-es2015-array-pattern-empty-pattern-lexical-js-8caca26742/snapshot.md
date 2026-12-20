## tokenizes: tokens

```
name[0,3] [[4,5] ][5,6] =[7,8] [[9,10] ][10,11] ;[11,12] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: VariableDeclaration[0,12] kind="let"
    declarations: VariableDeclarator[4,11]
      id: ArrayPattern[4,6]
      init: ArrayExpression[9,11]
```

## prints {"mode":"beautify"}: code

```
let [] = [];
```

## prints {"mode":"minify"}: code

```
let[]=[];
```

## prints {"mode":"copy"}: code

```
let [] = [];

```
