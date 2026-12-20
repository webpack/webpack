## tokenizes: tokens

```
name[0,3] [[4,5] ...[5,8] name[8,9] ][9,10] =[11,12] num[13,14] ;[14,15] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: VariableDeclaration[0,15] kind="let"
    declarations: VariableDeclarator[4,14]
      id: ArrayPattern[4,10]
        elements: RestElement[5,9]
          argument: Identifier[8,9] name="a"
      init: Literal[13,14] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
let [...a] = 0;
```

## prints {"mode":"minify"}: code

```
let[...a]=0;
```

## prints {"mode":"copy"}: code

```
let [...a] = 0;

```
