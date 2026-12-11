## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] void[23,27] ([28,29] {[29,30] name[30,31] :[31,32] name[32,33] ([33,34] )[34,35] }[35,36] )[36,37] .[37,38] name[38,39] ][39,40] }[40,41] end=41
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
          elements: UnaryExpression[23,39] prefix operator="void"
            argument: MemberExpression[28,39]
              object: ObjectExpression[29,36]
                properties: Property[30,35] kind="init"
                  key: Identifier[30,31] name="a"
                  value: CallExpression[32,35]
                    callee: Identifier[32,33] name="g"
              property: Identifier[38,39] name="a"
```

## prints {"mode":"beautify"}: code

```
function f(x, g) {
  return [void { a: g() }.a];
}
```

## prints {"mode":"minify"}: code

```
function f(x,g){return[void{a:g()}.a]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x,g){return[void{a:g()}.a]}
```

## prints {"mode":"copy"}: code

```
function f(x,g){return[void ({a:g()}).a]}
```
