## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] ([23,24] typeof[24,30] name[31,32] +/-[32,33] string[33,36|34,35]="x" )[36,37] +/-[37,38] string[38,40|39,39]="" ][40,41] }[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: FunctionDeclaration[0,42]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="b"
    params[1]: Identifier[13,14] name="c"
    body: BlockStatement[15,42]
      body: ReturnStatement[16,41]
        argument: ArrayExpression[22,41]
          elements: BinaryExpression[23,40] operator="+"
            left: BinaryExpression[24,36] operator="+"
              left: UnaryExpression[24,32] prefix operator="typeof"
                argument: Identifier[31,32] name="b"
              right: Literal[33,36] value="x" raw="\"x\""
            right: Literal[38,40] raw="\"\""
```

## prints {"mode":"beautify"}: code

```
function f(b, c) {
  return [typeof b + "x" + ""];
}
```

## prints {"mode":"minify"}: code

```
function f(b,c){return[typeof b+"x"+""]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(b,c){return[typeof b+"x"]}
```

## prints {"mode":"copy"}: code

```
function f(b,c){return[(typeof b+"x")+""]}
```
