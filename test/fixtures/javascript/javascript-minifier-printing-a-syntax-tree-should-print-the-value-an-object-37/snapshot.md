## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] [[23,24] true[24,28] ][28,29] [[29,30] num[30,31] ][31,32] .[32,33] name[33,34] ][34,35] }[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: FunctionDeclaration[0,36]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="g"
    body: BlockStatement[15,36]
      body: ReturnStatement[16,35]
        argument: ArrayExpression[22,35]
          elements: MemberExpression[23,34]
            object: MemberExpression[23,32] computed
              object: ArrayExpression[23,29]
                elements: Literal[24,28] value=true raw="true"
              property: Literal[30,31] value=0 raw="0"
            property: Identifier[33,34] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(x, g) {
  return [[true][0].x];
}
```

## prints {"mode":"minify"}: code

```
function f(x,g){return[[true][0].x]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x,g){return[(!0).x]}
```

## prints {"mode":"copy"}: code

```
function f(x,g){return[[true][0].x]}
```
