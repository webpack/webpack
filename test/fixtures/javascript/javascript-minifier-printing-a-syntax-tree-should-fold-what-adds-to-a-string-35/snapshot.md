## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] +/-[23,24] ([24,25] string[25,27|26,26]="" +/-[27,28] typeof[28,34] name[35,36] )[36,37] ][37,38] }[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: FunctionDeclaration[0,39]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="b"
    params[1]: Identifier[13,14] name="c"
    body: BlockStatement[15,39]
      body: ReturnStatement[16,38]
        argument: ArrayExpression[22,38]
          elements: UnaryExpression[23,37] prefix operator="-"
            argument: BinaryExpression[25,36] operator="+"
              left: Literal[25,27] raw="\"\""
              right: UnaryExpression[28,36] prefix operator="typeof"
                argument: Identifier[35,36] name="b"
```

## prints {"mode":"beautify"}: code

```
function f(b, c) {
  return [-("" + typeof b)];
}
```

## prints {"mode":"minify"}: code

```
function f(b,c){return[-(""+typeof b)]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(b,c){return[-(""+typeof b)]}
```

## prints {"mode":"copy"}: code

```
function f(b,c){return[-(""+typeof b)]}
```
