## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] num[23,25]=1n +/-[25,26] num[26,27] ][27,28] }[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: FunctionDeclaration[0,29]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="b"
    params[1]: Identifier[13,14] name="c"
    body: BlockStatement[15,29]
      body: ReturnStatement[16,28]
        argument: ArrayExpression[22,28]
          elements: BinaryExpression[23,27] operator="+"
            left: Literal[23,25] value=1n raw="1n"
            right: Literal[26,27] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(b, c) {
  return [1n + 1];
}
```

## prints {"mode":"minify"}: code

```
function f(b,c){return[1n+1]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(b,c){return[1n+1]}
```

## prints {"mode":"copy"}: code

```
function f(b,c){return[1n+1]}
```
