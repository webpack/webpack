## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] )[18,19] {[19,20] return[20,26] name[27,28] /[28,29] ([29,30] name[30,31] +/-[31,32] num[32,33] )[33,34] }[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: FunctionDeclaration[0,35]
    id: Identifier[9,17] name="variance"
    body: BlockStatement[19,35]
      body: ReturnStatement[20,34]
        argument: BinaryExpression[27,34] operator="/"
          left: Identifier[27,28] name="s"
          right: BinaryExpression[30,33] operator="-"
            left: Identifier[30,31] name="a"
            right: Literal[32,33] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function variance() {
  return s / (a - 1);
}
```

## prints {"mode":"minify"}: code

```
function variance(){return s/(a-1)}
```

## prints {"mode":"copy"}: code

```
function variance(){return s/(a-1)}
```
