## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] [[11,12] name[12,13] ][13,14] =[15,16] [[17,18] num[18,19] ][19,20] )[20,21] {[22,23] }[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: FunctionDeclaration[0,24]
    id: Identifier[9,10] name="f"
    params: AssignmentPattern[11,20]
      left: ArrayPattern[11,14]
        elements: Identifier[12,13] name="x"
      right: ArrayExpression[17,20]
        elements: Literal[18,19] value=1 raw="1"
    body: BlockStatement[22,24]
```

## prints {"mode":"beautify"}: code

```
function f([x] = [ 1 ]) {}
```

## prints {"mode":"minify"}: code

```
function f([x]=[1]){}
```
