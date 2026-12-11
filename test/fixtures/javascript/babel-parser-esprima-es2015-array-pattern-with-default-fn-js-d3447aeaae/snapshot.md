## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] [[11,12] name[12,13] =[13,14] num[14,15] ][15,16] )[16,17] {[18,19] }[19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: FunctionDeclaration[0,20]
    id: Identifier[9,10] name="a"
    params: ArrayPattern[11,16]
      elements: AssignmentPattern[12,15]
        left: Identifier[12,13] name="a"
        right: Literal[14,15] value=0 raw="0"
    body: BlockStatement[18,20]
```

## prints {"mode":"beautify"}: code

```
function a([a = 0]) {}
```

## prints {"mode":"minify"}: code

```
function a([a=0]){}
```

## prints {"mode":"copy"}: code

```
function a([a=0]) {}

```
