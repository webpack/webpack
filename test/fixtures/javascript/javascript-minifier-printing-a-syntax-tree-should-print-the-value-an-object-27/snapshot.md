## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] ([23,24] {[24,25] name[25,26] :[26,27] {[27,28] name[28,29] :[29,30] num[30,31] ,[31,32] name[32,33] :[33,34] name[34,35] ([35,36] )[36,37] }[37,38] }[38,39] )[39,40] .[40,41] name[41,42] .[42,43] name[43,44] +/-[44,45] num[45,46] ][46,47] }[47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: FunctionDeclaration[0,48]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="g"
    body: BlockStatement[15,48]
      body: ReturnStatement[16,47]
        argument: ArrayExpression[22,47]
          elements: BinaryExpression[23,46] operator="+"
            left: MemberExpression[23,44]
              object: MemberExpression[23,42]
                object: ObjectExpression[24,39]
                  properties: Property[25,38] kind="init"
                    key: Identifier[25,26] name="a"
                    value: ObjectExpression[27,38]
                      properties[0]: Property[28,31] kind="init"
                        key: Identifier[28,29] name="b"
                        value: Literal[30,31] value=1 raw="1"
                      properties[1]: Property[32,37] kind="init"
                        key: Identifier[32,33] name="c"
                        value: CallExpression[34,37]
                          callee: Identifier[34,35] name="g"
                property: Identifier[41,42] name="a"
              property: Identifier[43,44] name="b"
            right: Literal[45,46] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(x, g) {
  return [{ a: { b: 1, c: g() } }.a.b + 1];
}
```

## prints {"mode":"minify"}: code

```
function f(x,g){return[{a:{b:1,c:g()}}.a.b+1]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x,g){return[{b:1,c:g()}.b+1]}
```

## prints {"mode":"copy"}: code

```
function f(x,g){return[({a:{b:1,c:g()}}).a.b+1]}
```
