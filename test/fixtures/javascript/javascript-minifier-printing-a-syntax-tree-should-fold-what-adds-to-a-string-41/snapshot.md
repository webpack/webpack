## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] ([23,24] name[24,25] ?[25,26] string[26,29|27,28]="x" :[29,30] string[30,33|31,32]="y" )[33,34] +/-[34,35] string[35,37|36,36]="" ][37,38] }[38,39] end=39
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
          elements: BinaryExpression[23,37] operator="+"
            left: ConditionalExpression[24,33]
              test: Identifier[24,25] name="b"
              consequent: Literal[26,29] value="x" raw="\"x\""
              alternate: Literal[30,33] value="y" raw="\"y\""
            right: Literal[35,37] raw="\"\""
```

## prints {"mode":"beautify"}: code

```
function f(b, c) {
  return [(b ? "x" : "y") + ""];
}
```

## prints {"mode":"minify"}: code

```
function f(b,c){return[(b?"x":"y")+""]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(b,c){return[(b?"x":"y")+""]}
```

## prints {"mode":"copy"}: code

```
function f(b,c){return[(b?"x":"y")+""]}
```
