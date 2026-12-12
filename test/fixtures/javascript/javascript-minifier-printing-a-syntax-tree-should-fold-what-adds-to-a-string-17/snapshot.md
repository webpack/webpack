## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] string[23,25|24,24]="" +/-[25,26] num[26,30]=123n ][30,31] }[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: FunctionDeclaration[0,32]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="b"
    params[1]: Identifier[13,14] name="c"
    body: BlockStatement[15,32]
      body: ReturnStatement[16,31]
        argument: ArrayExpression[22,31]
          elements: BinaryExpression[23,30] operator="+"
            left: Literal[23,25] raw="\"\""
            right: Literal[26,30] value=123n raw="123n"
```

## prints {"mode":"beautify"}: code

```
function f(b, c) {
  return ["" + 123n];
}
```

## prints {"mode":"minify"}: code

```
function f(b,c){return[""+123n]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(b,c){return["123"]}
```

## prints {"mode":"copy"}: code

```
function f(b,c){return[""+123n]}
```
