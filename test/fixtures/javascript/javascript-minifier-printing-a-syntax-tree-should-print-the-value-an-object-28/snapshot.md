## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] name[23,24] .[24,25] name[25,26] .[26,27] name[27,28] +/-[28,29] num[29,30] ][30,31] }[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: FunctionDeclaration[0,32]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="g"
    body: BlockStatement[15,32]
      body: ReturnStatement[16,31]
        argument: ArrayExpression[22,31]
          elements: BinaryExpression[23,30] operator="+"
            left: MemberExpression[23,28]
              object: MemberExpression[23,26]
                object: Identifier[23,24] name="x"
                property: Identifier[25,26] name="a"
              property: Identifier[27,28] name="b"
            right: Literal[29,30] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(x, g) {
  return [x.a.b + 1];
}
```

## prints {"mode":"minify"}: code

```
function f(x,g){return[x.a.b+1]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x,g){return[x.a.b+1]}
```

## prints {"mode":"copy"}: code

```
function f(x,g){return[x.a.b+1]}
```
