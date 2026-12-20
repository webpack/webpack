## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,17] ,[17,18] name[19,20] =[21,22] num[23,25] )[25,26] {[27,28] }[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: FunctionDeclaration[0,29]
    id: Identifier[9,15] name="normal"
    params[0]: Identifier[16,17] name="x"
    params[1]: AssignmentPattern[19,25]
      left: Identifier[19,20] name="y"
      right: Literal[23,25] value=10 raw="10"
    body: BlockStatement[27,29]
```

## prints {"mode":"beautify"}: code

```
function normal(x, y = 10) {}
```

## prints {"mode":"minify"}: code

```
function normal(x,y=10){}
```
