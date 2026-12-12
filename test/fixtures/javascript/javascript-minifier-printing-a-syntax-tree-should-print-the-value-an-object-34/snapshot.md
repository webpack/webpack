## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] delete[23,29] ([30,31] {[31,32] name[32,33] :[33,34] num[34,35] }[35,36] )[36,37] .[37,38] name[38,39] ][39,40] }[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: FunctionDeclaration[0,41]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="g"
    body: BlockStatement[15,41]
      body: ReturnStatement[16,40]
        argument: ArrayExpression[22,40]
          elements: UnaryExpression[23,39] prefix operator="delete"
            argument: MemberExpression[30,39]
              object: ObjectExpression[31,36]
                properties: Property[32,35] kind="init"
                  key: Identifier[32,33] name="a"
                  value: Literal[34,35] value=1 raw="1"
              property: Identifier[38,39] name="a"
```

## prints {"mode":"beautify"}: code

```
function f(x, g) {
  return [delete { a: 1 }.a];
}
```

## prints {"mode":"minify"}: code

```
function f(x,g){return[delete{a:1}.a]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x,g){return[!0]}
```

## prints {"mode":"copy"}: code

```
function f(x,g){return[delete ({a:1}).a]}
```
