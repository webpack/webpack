## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] [[23,24] num[24,25] ,[25,26] ,[26,27] num[27,28] ][28,29] +/-[29,30] string[30,32|31,31]="" ][32,33] }[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: FunctionDeclaration[0,34]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="b"
    params[1]: Identifier[13,14] name="c"
    body: BlockStatement[15,34]
      body: ReturnStatement[16,33]
        argument: ArrayExpression[22,33]
          elements: BinaryExpression[23,32] operator="+"
            left: ArrayExpression[23,29]
              elements[0]: Literal[24,25] value=1 raw="1"
              elements[1]: null
              elements[2]: Literal[27,28] value=2 raw="2"
            right: Literal[30,32] raw="\"\""
```

## prints {"mode":"beautify"}: code

```
function f(b, c) {
  return [[1, , 2] + ""];
}
```

## prints {"mode":"minify"}: code

```
function f(b,c){return[[1,,2]+""]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(b,c){return["1,,2"]}
```

## prints {"mode":"copy"}: code

```
function f(b,c){return[[1,,2]+""]}
```
