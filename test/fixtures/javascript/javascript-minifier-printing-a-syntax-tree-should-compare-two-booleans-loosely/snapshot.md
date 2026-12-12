## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] [[24,25] !/~[25,26] name[26,27] ==/!=/===/!==[27,30] !/~[30,31] name[31,32] ][32,33] }[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: FunctionDeclaration[0,34]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="y"
    params[2]: Identifier[15,16] name="g"
    body: BlockStatement[17,34]
      body: ReturnStatement[18,33]
        argument: ArrayExpression[24,33]
          elements: BinaryExpression[25,32] operator="==="
            left: UnaryExpression[25,27] prefix operator="!"
              argument: Identifier[26,27] name="x"
            right: UnaryExpression[30,32] prefix operator="!"
              argument: Identifier[31,32] name="y"
```

## prints {"mode":"beautify"}: code

```
function f(x, y, g) {
  return [!x === !y];
}
```

## prints {"mode":"minify"}: code

```
function f(x,y,g){return[!x===!y]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x,y,g){return[!x==!y]}
```

## prints {"mode":"copy"}: code

```
function f(x,y,g){return[!x===!y]}
```
