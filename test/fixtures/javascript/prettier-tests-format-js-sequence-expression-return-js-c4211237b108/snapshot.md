## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] return[17,23] ([24,25] name[25,26] ,[26,27] name[28,29] )[29,30] ;[30,31] return[34,40] name[41,42] ,[42,43] name[44,45] ;[45,46] }[47,48] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: FunctionDeclaration[0,48]
    id: Identifier[9,10] name="a"
    body: BlockStatement[13,48]
      body[0]: ReturnStatement[17,31]
        argument: SequenceExpression[25,29]
          expressions[0]: Identifier[25,26] name="a"
          expressions[1]: Identifier[28,29] name="b"
      body[1]: ReturnStatement[34,46]
        argument: SequenceExpression[41,45]
          expressions[0]: Identifier[41,42] name="a"
          expressions[1]: Identifier[44,45] name="b"
```

## prints {"mode":"beautify"}: code

```
function a() {
  return a, b;
  return a, b;
}
```

## prints {"mode":"minify"}: code

```
function a(){return a,b;return a,b}
```

## prints {"mode":"copy"}: code

```
function a() {
  return (a, b);
  return a, b;
}

```
