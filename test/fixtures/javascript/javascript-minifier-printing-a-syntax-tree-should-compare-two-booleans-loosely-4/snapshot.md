## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] [[24,25] !/~[25,26] name[26,27] ==/!=/===/!==[27,30] name[30,31] ][31,32] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: FunctionDeclaration[0,33]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="y"
    params[2]: Identifier[15,16] name="g"
    body: BlockStatement[17,33]
      body: ReturnStatement[18,32]
        argument: ArrayExpression[24,32]
          elements: BinaryExpression[25,31] operator="==="
            left: UnaryExpression[25,27] prefix operator="!"
              argument: Identifier[26,27] name="x"
            right: Identifier[30,31] name="y"
```

## prints {"mode":"beautify"}: code

```
function f(x, y, g) {
  return [!x === y];
}
```

## prints {"mode":"minify"}: code

```
function f(x,y,g){return[!x===y]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x,y,g){return[!x===y]}
```

## prints {"mode":"copy"}: code

```
function f(x,y,g){return[!x===y]}
```
