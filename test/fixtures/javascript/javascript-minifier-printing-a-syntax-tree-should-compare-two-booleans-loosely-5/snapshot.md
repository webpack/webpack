## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] [[24,25] !/~[25,26] !/~[26,27] name[27,28] ==/!=/===/!==[28,31] !/~[31,32] name[32,33] ][33,34] }[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: FunctionDeclaration[0,35]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="y"
    params[2]: Identifier[15,16] name="g"
    body: BlockStatement[17,35]
      body: ReturnStatement[18,34]
        argument: ArrayExpression[24,34]
          elements: BinaryExpression[25,33] operator="==="
            left: UnaryExpression[25,28] prefix operator="!"
              argument: UnaryExpression[26,28] prefix operator="!"
                argument: Identifier[27,28] name="x"
            right: UnaryExpression[31,33] prefix operator="!"
              argument: Identifier[32,33] name="y"
```

## prints {"mode":"beautify"}: code

```
function f(x, y, g) {
  return [!!x === !y];
}
```

## prints {"mode":"minify"}: code

```
function f(x,y,g){return[!!x===!y]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x,y,g){return[!!x===!y]}
```

## prints {"mode":"copy"}: code

```
function f(x,y,g){return[!!x===!y]}
```
