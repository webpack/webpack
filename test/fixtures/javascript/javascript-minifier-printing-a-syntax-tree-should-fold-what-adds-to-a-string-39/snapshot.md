## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] string[23,25|24,24]="" +/-[25,26] ([26,27] {[27,28] }[28,29] +/-[29,30] string[30,33|31,32]="x" )[33,34] ][34,35] }[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: FunctionDeclaration[0,36]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="b"
    params[1]: Identifier[13,14] name="c"
    body: BlockStatement[15,36]
      body: ReturnStatement[16,35]
        argument: ArrayExpression[22,35]
          elements: BinaryExpression[23,34] operator="+"
            left: Literal[23,25] raw="\"\""
            right: BinaryExpression[27,33] operator="+"
              left: ObjectExpression[27,29]
              right: Literal[30,33] value="x" raw="\"x\""
```

## prints {"mode":"beautify"}: code

```
function f(b, c) {
  return ["" + ({} + "x")];
}
```

## prints {"mode":"minify"}: code

```
function f(b,c){return[""+({}+"x")]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(b,c){return[""+({}+"x")]}
```

## prints {"mode":"copy"}: code

```
function f(b,c){return[""+({}+"x")]}
```
