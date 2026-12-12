## tokenizes: tokens

```
name[0,3] name[5,6] =[7,8] [[9,10] num[11,12] ,[13,14] num[15,16] ][17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: VariableDeclaration[0,18] kind="let"
    declarations: VariableDeclarator[5,18]
      id: Identifier[5,6] name="x"
      init: ArrayExpression[9,18]
        elements[0]: Literal[11,12] value=1 raw="1"
        elements[1]: Literal[15,16] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
let x = [1, 2];
```

## prints {"mode":"minify"}: code

```
let x=[1,2];
```

## prints {"mode":"copy"}: code

```
let  x = [ 1 , 2 ]
```
