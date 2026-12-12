## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] [[23,24] num[24,25] ,[25,26] null[26,30] ,[30,31] num[31,32] ][32,33] +/-[33,34] string[34,36|35,35]="" ][36,37] }[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: FunctionDeclaration[0,38]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="b"
    params[1]: Identifier[13,14] name="c"
    body: BlockStatement[15,38]
      body: ReturnStatement[16,37]
        argument: ArrayExpression[22,37]
          elements: BinaryExpression[23,36] operator="+"
            left: ArrayExpression[23,33]
              elements[0]: Literal[24,25] value=1 raw="1"
              elements[1]: Literal[26,30] raw="null"
              elements[2]: Literal[31,32] value=2 raw="2"
            right: Literal[34,36] raw="\"\""
```

## prints {"mode":"beautify"}: code

```
function f(b, c) {
  return [[1, null, 2] + ""];
}
```

## prints {"mode":"minify"}: code

```
function f(b,c){return[[1,null,2]+""]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(b,c){return["1,,2"]}
```

## prints {"mode":"copy"}: code

```
function f(b,c){return[[1,null,2]+""]}
```
