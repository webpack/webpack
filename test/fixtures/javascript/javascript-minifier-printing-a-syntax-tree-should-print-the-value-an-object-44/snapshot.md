## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] [[23,24] num[24,25] ][25,26] [[26,27] num[27,28] ][28,29] .[29,30] name[30,31] ][31,32] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: FunctionDeclaration[0,33]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="g"
    body: BlockStatement[15,33]
      body: ReturnStatement[16,32]
        argument: ArrayExpression[22,32]
          elements: MemberExpression[23,31]
            object: MemberExpression[23,29] computed
              object: ArrayExpression[23,26]
                elements: Literal[24,25] value=1 raw="1"
              property: Literal[27,28] value=0 raw="0"
            property: Identifier[30,31] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(x, g) {
  return [[1][0].x];
}
```

## prints {"mode":"minify"}: code

```
function f(x,g){return[[1][0].x]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x,g){return[1..x]}
```

## prints {"mode":"copy"}: code

```
function f(x,g){return[[1][0].x]}
```
