## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] ([23,24] {[24,25] name[25,26] :[26,27] true[27,31] }[31,32] )[32,33] .[33,34] name[34,35] **[35,37] name[37,38] ][38,39] }[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: FunctionDeclaration[0,40]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="g"
    body: BlockStatement[15,40]
      body: ReturnStatement[16,39]
        argument: ArrayExpression[22,39]
          elements: BinaryExpression[23,38] operator="**"
            left: MemberExpression[23,35]
              object: ObjectExpression[24,32]
                properties: Property[25,31] kind="init"
                  key: Identifier[25,26] name="a"
                  value: Literal[27,31] value=true raw="true"
              property: Identifier[34,35] name="a"
            right: Identifier[37,38] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(x, g) {
  return [{ a: true }.a ** x];
}
```

## prints {"mode":"minify"}: code

```
function f(x,g){return[{a:true}.a**x]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x,g){return[(!0)**x]}
```

## prints {"mode":"copy"}: code

```
function f(x,g){return[({a:true}).a**x]}
```
