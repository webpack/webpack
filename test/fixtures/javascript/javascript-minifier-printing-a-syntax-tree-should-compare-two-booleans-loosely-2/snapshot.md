## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] [[24,25] name[25,26] </>/<=/>=[26,27] num[27,28] ==/!=/===/!==[28,31] name[31,32] </>/<=/>=[32,33] num[33,34] ][34,35] }[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: FunctionDeclaration[0,36]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="y"
    params[2]: Identifier[15,16] name="g"
    body: BlockStatement[17,36]
      body: ReturnStatement[18,35]
        argument: ArrayExpression[24,35]
          elements: BinaryExpression[25,34] operator="!=="
            left: BinaryExpression[25,28] operator="<"
              left: Identifier[25,26] name="x"
              right: Literal[27,28] value=1 raw="1"
            right: BinaryExpression[31,34] operator=">"
              left: Identifier[31,32] name="y"
              right: Literal[33,34] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f(x, y, g) {
  return [x < 1 !== y > 2];
}
```

## prints {"mode":"minify"}: code

```
function f(x,y,g){return[x<1!==y>2]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x,y,g){return[x<1!=y>2]}
```

## prints {"mode":"copy"}: code

```
function f(x,y,g){return[x<1!==y>2]}
```
