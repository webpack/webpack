## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] ([23,24] name[24,25] +/-[25,26] string[26,29|27,28]="x" )[29,30] +/-[30,31] string[31,33|32,32]="" ][33,34] }[34,35] end=35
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
            left: BinaryExpression[24,29] operator="+"
              left: Identifier[24,25] name="b"
              right: Literal[26,29] value="x" raw="\"x\""
            right: Literal[31,33] raw="\"\""
```

## prints {"mode":"beautify"}: code

```
function f(b, c) {
  return [b + "x" + ""];
}
```

## prints {"mode":"minify"}: code

```
function f(b,c){return[b+"x"+""]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(b,c){return[b+"x"]}
```

## prints {"mode":"copy"}: code

```
function f(b,c){return[(b+"x")+""]}
```
