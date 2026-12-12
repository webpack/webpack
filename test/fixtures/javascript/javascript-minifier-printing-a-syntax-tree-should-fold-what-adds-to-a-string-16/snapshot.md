## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] [[23,24] +/-[24,25] num[25,26] ,[26,27] true[27,31] ][31,32] +/-[32,33] string[33,35|34,34]="" ][35,36] }[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: FunctionDeclaration[0,37]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="b"
    params[1]: Identifier[13,14] name="c"
    body: BlockStatement[15,37]
      body: ReturnStatement[16,36]
        argument: ArrayExpression[22,36]
          elements: BinaryExpression[23,35] operator="+"
            left: ArrayExpression[23,32]
              elements[0]: UnaryExpression[24,26] prefix operator="-"
                argument: Literal[25,26] value=0 raw="0"
              elements[1]: Literal[27,31] value=true raw="true"
            right: Literal[33,35] raw="\"\""
```

## prints {"mode":"beautify"}: code

```
function f(b, c) {
  return [[-0, true] + ""];
}
```

## prints {"mode":"minify"}: code

```
function f(b,c){return[[-0,true]+""]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(b,c){return["0,true"]}
```

## prints {"mode":"copy"}: code

```
function f(b,c){return[[-0,true]+""]}
```
