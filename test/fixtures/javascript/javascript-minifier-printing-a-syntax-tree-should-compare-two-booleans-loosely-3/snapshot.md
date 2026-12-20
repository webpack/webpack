## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] [[24,25] name[25,26] instanceof[27,37] name[38,39] ==/!=/===/!==[39,42] !/~[42,43] name[43,44] ][44,45] }[45,46] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: FunctionDeclaration[0,46]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="y"
    params[2]: Identifier[15,16] name="g"
    body: BlockStatement[17,46]
      body: ReturnStatement[18,45]
        argument: ArrayExpression[24,45]
          elements: BinaryExpression[25,44] operator="==="
            left: BinaryExpression[25,39] operator="instanceof"
              left: Identifier[25,26] name="x"
              right: Identifier[38,39] name="g"
            right: UnaryExpression[42,44] prefix operator="!"
              argument: Identifier[43,44] name="y"
```

## prints {"mode":"beautify"}: code

```
function f(x, y, g) {
  return [x instanceof g === !y];
}
```

## prints {"mode":"minify"}: code

```
function f(x,y,g){return[x instanceof g===!y]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x,y,g){return[x instanceof g==!y]}
```

## prints {"mode":"copy"}: code

```
function f(x,y,g){return[x instanceof g===!y]}
```
