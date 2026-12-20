## tokenizes: tokens

```
name[0,3] [[4,5] name[5,6] ,[6,7] ,[7,8] name[8,9] ][9,10] =[10,11] num[11,12] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: VariableDeclaration[0,12] kind="let"
    declarations: VariableDeclarator[4,12]
      id: ArrayPattern[4,10]
        elements[0]: Identifier[5,6] name="a"
        elements[1]: null
        elements[2]: Identifier[8,9] name="b"
      init: Literal[11,12] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
let [a, , b] = 0;
```

## prints {"mode":"minify"}: code

```
let[a,,b]=0;
```

## prints {"mode":"copy"}: code

```
let [a,,b]=0

```
