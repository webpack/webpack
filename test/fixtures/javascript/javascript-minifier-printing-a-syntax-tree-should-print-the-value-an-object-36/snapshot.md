## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] ([23,24] {[24,25] name[25,26] :[26,27] true[27,31] }[31,32] )[32,33] .[33,34] name[34,35] .[35,36] name[36,37] ][37,38] }[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: FunctionDeclaration[0,39]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="g"
    body: BlockStatement[15,39]
      body: ReturnStatement[16,38]
        argument: ArrayExpression[22,38]
          elements: MemberExpression[23,37]
            object: MemberExpression[23,35]
              object: ObjectExpression[24,32]
                properties: Property[25,31] kind="init"
                  key: Identifier[25,26] name="a"
                  value: Literal[27,31] value=true raw="true"
              property: Identifier[34,35] name="a"
            property: Identifier[36,37] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(x, g) {
  return [{ a: true }.a.x];
}
```

## prints {"mode":"minify"}: code

```
function f(x,g){return[{a:true}.a.x]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x,g){return[(!0).x]}
```

## prints {"mode":"copy"}: code

```
function f(x,g){return[({a:true}).a.x]}
```
