## tokenizes: tokens

```
name[0,3] [[4,5] name[5,6] ,[6,7] ,[7,8] ][8,9] =[9,10] num[10,11] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: VariableDeclaration[0,11] kind="let"
    declarations: VariableDeclarator[4,11]
      id: ArrayPattern[4,9]
        elements[0]: Identifier[5,6] name="a"
        elements[1]: null
      init: Literal[10,11] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
let [a, ,] = 0;
```

## prints {"mode":"minify"}: code

```
let[a,,]=0;
```

## prints {"mode":"copy"}: code

```
let [a,,]=0

```
