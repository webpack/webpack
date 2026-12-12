## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] ([23,24] name[24,25] +/-[25,26] typeof[26,32] name[33,34] )[34,35] +/-[35,36] string[36,38|37,37]="" ][38,39] }[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: FunctionDeclaration[0,40]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="b"
    params[1]: Identifier[13,14] name="c"
    body: BlockStatement[15,40]
      body: ReturnStatement[16,39]
        argument: ArrayExpression[22,39]
          elements: BinaryExpression[23,38] operator="+"
            left: BinaryExpression[24,34] operator="+"
              left: Identifier[24,25] name="c"
              right: UnaryExpression[26,34] prefix operator="typeof"
                argument: Identifier[33,34] name="b"
            right: Literal[36,38] raw="\"\""
```

## prints {"mode":"beautify"}: code

```
function f(b, c) {
  return [c + typeof b + ""];
}
```

## prints {"mode":"minify"}: code

```
function f(b,c){return[c+typeof b+""]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(b,c){return[c+typeof b]}
```

## prints {"mode":"copy"}: code

```
function f(b,c){return[(c+typeof b)+""]}
```
