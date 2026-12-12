## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,16] )[16,17] {[18,19] return[23,29] name[30,33] +/-[34,35] num[36,37] +/-[38,39] num[40,41] ;[41,42] }[43,44] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: FunctionDeclaration[0,44]
    id: Identifier[9,12] name="foo"
    params: Identifier[13,16] name="bar"
    body: BlockStatement[18,44]
      body: ReturnStatement[23,42]
        argument: BinaryExpression[30,41] operator="+"
          left: BinaryExpression[30,37] operator="+"
            left: Identifier[30,33] name="bar"
            right: Literal[36,37] value=3 raw="3"
          right: Literal[40,41] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
function foo(bar) {
  return bar + 3 + 4;
}
```

## prints {"mode":"minify"}: code

```
function foo(bar){return bar+3+4}
```

## prints {"mode":"copy"}: code

```
function foo(bar) { 
  return bar + 3 + 4;
}

```
