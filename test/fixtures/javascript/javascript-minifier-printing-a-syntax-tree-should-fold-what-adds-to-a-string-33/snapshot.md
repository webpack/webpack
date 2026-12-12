## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] string[23,25|24,24]="" +/-[25,26] ([26,27] name[27,28] +/-[28,29] string[29,32|30,31]="x" )[32,33] ][33,34] }[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: FunctionDeclaration[0,35]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="b"
    params[1]: Identifier[13,14] name="c"
    body: BlockStatement[15,35]
      body: ReturnStatement[16,34]
        argument: ArrayExpression[22,34]
          elements: BinaryExpression[23,33] operator="+"
            left: Literal[23,25] raw="\"\""
            right: BinaryExpression[27,32] operator="+"
              left: Identifier[27,28] name="b"
              right: Literal[29,32] value="x" raw="\"x\""
```

## prints {"mode":"beautify"}: code

```
function f(b, c) {
  return ["" + (b + "x")];
}
```

## prints {"mode":"minify"}: code

```
function f(b,c){return[""+(b+"x")]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(b,c){return[""+(b+"x")]}
```

## prints {"mode":"copy"}: code

```
function f(b,c){return[""+(b+"x")]}
```
