## tokenizes: tokens

```
name[0,3] [[4,5] name[5,6] ,[6,7] ][7,8] =[9,10] num[11,12] ;[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: VariableDeclaration[0,13] kind="let"
    declarations: VariableDeclarator[4,12]
      id: ArrayPattern[4,8]
        elements: Identifier[5,6] name="a"
      init: Literal[11,12] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
let [a] = 0;
```

## prints {"mode":"minify"}: code

```
let[a]=0;
```

## prints {"mode":"copy"}: code

```
let [a,] = 0;

```
