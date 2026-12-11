## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] name[23,24] **[24,26] ([26,27] {[27,28] name[28,29] :[29,30] true[30,34] }[34,35] )[35,36] .[36,37] name[37,38] ][38,39] }[39,40] end=40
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
            left: Identifier[23,24] name="x"
            right: MemberExpression[26,38]
              object: ObjectExpression[27,35]
                properties: Property[28,34] kind="init"
                  key: Identifier[28,29] name="a"
                  value: Literal[30,34] value=true raw="true"
              property: Identifier[37,38] name="a"
```

## prints {"mode":"beautify"}: code

```
function f(x, g) {
  return [x ** { a: true }.a];
}
```

## prints {"mode":"minify"}: code

```
function f(x,g){return[x**{a:true}.a]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x,g){return[x**!0]}
```

## prints {"mode":"copy"}: code

```
function f(x,g){return[x**({a:true}).a]}
```
