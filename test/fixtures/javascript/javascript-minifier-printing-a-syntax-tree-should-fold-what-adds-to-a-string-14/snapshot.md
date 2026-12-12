## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] [[23,24] num[24,25] ,[25,26] name[26,35] ,[35,36] num[36,37] ][37,38] +/-[38,39] string[39,41|40,40]="" ][41,42] }[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: FunctionDeclaration[0,43]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="b"
    params[1]: Identifier[13,14] name="c"
    body: BlockStatement[15,43]
      body: ReturnStatement[16,42]
        argument: ArrayExpression[22,42]
          elements: BinaryExpression[23,41] operator="+"
            left: ArrayExpression[23,38]
              elements[0]: Literal[24,25] value=1 raw="1"
              elements[1]: Identifier[26,35] name="undefined"
              elements[2]: Literal[36,37] value=2 raw="2"
            right: Literal[39,41] raw="\"\""
```

## prints {"mode":"beautify"}: code

```
function f(b, c) {
  return [[1, undefined, 2] + ""];
}
```

## prints {"mode":"minify"}: code

```
function f(b,c){return[[1,undefined,2]+""]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(b,c){return["1,,2"]}
```

## prints {"mode":"copy"}: code

```
function f(b,c){return[[1,undefined,2]+""]}
```
