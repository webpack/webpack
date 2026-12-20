## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] ([23,24] string[24,26|25,25]="" +/-[26,27] typeof[27,33] name[34,35] )[35,36] .[36,37] name[37,43] ][43,44] }[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: FunctionDeclaration[0,45]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="b"
    params[1]: Identifier[13,14] name="c"
    body: BlockStatement[15,45]
      body: ReturnStatement[16,44]
        argument: ArrayExpression[22,44]
          elements: MemberExpression[23,43]
            object: BinaryExpression[24,35] operator="+"
              left: Literal[24,26] raw="\"\""
              right: UnaryExpression[27,35] prefix operator="typeof"
                argument: Identifier[34,35] name="b"
            property: Identifier[37,43] name="length"
```

## prints {"mode":"beautify"}: code

```
function f(b, c) {
  return [("" + typeof b).length];
}
```

## prints {"mode":"minify"}: code

```
function f(b,c){return[(""+typeof b).length]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(b,c){return[(""+typeof b).length]}
```

## prints {"mode":"copy"}: code

```
function f(b,c){return[(""+typeof b).length]}
```
