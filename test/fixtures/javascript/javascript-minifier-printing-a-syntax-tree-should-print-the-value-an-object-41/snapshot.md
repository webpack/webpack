## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] !/~[23,24] ([24,25] {[25,26] name[26,27] :[27,28] true[28,32] }[32,33] )[33,34] .[34,35] name[35,36] ][36,37] }[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: FunctionDeclaration[0,38]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="g"
    body: BlockStatement[15,38]
      body: ReturnStatement[16,37]
        argument: ArrayExpression[22,37]
          elements: UnaryExpression[23,36] prefix operator="!"
            argument: MemberExpression[24,36]
              object: ObjectExpression[25,33]
                properties: Property[26,32] kind="init"
                  key: Identifier[26,27] name="a"
                  value: Literal[28,32] value=true raw="true"
              property: Identifier[35,36] name="a"
```

## prints {"mode":"beautify"}: code

```
function f(x, g) {
  return [!{ a: true }.a];
}
```

## prints {"mode":"minify"}: code

```
function f(x,g){return[!{a:true}.a]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x,g){return[!1]}
```

## prints {"mode":"copy"}: code

```
function f(x,g){return[!({a:true}).a]}
```
