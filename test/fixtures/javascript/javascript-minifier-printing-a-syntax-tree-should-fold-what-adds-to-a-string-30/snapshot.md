## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] ([23,24] name[24,25] +/-[25,26] name[26,27] )[27,28] +/-[28,29] string[29,31|30,30]="" ][31,32] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: FunctionDeclaration[0,33]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="b"
    params[1]: Identifier[13,14] name="c"
    body: BlockStatement[15,33]
      body: ReturnStatement[16,32]
        argument: ArrayExpression[22,32]
          elements: BinaryExpression[23,31] operator="+"
            left: BinaryExpression[24,27] operator="+"
              left: Identifier[24,25] name="c"
              right: Identifier[26,27] name="b"
            right: Literal[29,31] raw="\"\""
```

## prints {"mode":"beautify"}: code

```
function f(b, c) {
  return [c + b + ""];
}
```

## prints {"mode":"minify"}: code

```
function f(b,c){return[c+b+""]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(b,c){return[c+b+""]}
```

## prints {"mode":"copy"}: code

```
function f(b,c){return[(c+b)+""]}
```
