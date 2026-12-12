## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] [[23,24] num[24,26]=1n ][26,27] +/-[27,28] string[28,30|29,29]="" ][30,31] }[31,32] end=32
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
            left: ArrayExpression[23,27]
              elements: Literal[24,26] value=1n raw="1n"
            right: Literal[28,30] raw="\"\""
```

## prints {"mode":"beautify"}: code

```
function f(b, c) {
  return [[1n] + ""];
}
```

## prints {"mode":"minify"}: code

```
function f(b,c){return[[1n]+""]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(b,c){return[[1n]+""]}
```

## prints {"mode":"copy"}: code

```
function f(b,c){return[[1n]+""]}
```
