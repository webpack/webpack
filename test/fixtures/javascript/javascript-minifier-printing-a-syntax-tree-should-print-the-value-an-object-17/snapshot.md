## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] ([23,24] {[24,25] name[25,26] :[26,27] num[27,28] }[28,29] )[29,30] ?.[30,32] name[32,33] +/-[33,34] num[34,35] ][35,36] }[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: FunctionDeclaration[0,37]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="g"
    body: BlockStatement[15,37]
      body: ReturnStatement[16,36]
        argument: ArrayExpression[22,36]
          elements: BinaryExpression[23,35] operator="+"
            left: ChainExpression[23,33]
              expression: MemberExpression[23,33] optional
                object: ObjectExpression[24,29]
                  properties: Property[25,28] kind="init"
                    key: Identifier[25,26] name="a"
                    value: Literal[27,28] value=1 raw="1"
                property: Identifier[32,33] name="a"
            right: Literal[34,35] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(x, g) {
  return [{ a: 1 }?.a + 1];
}
```

## prints {"mode":"minify"}: code

```
function f(x,g){return[{a:1}?.a+1]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x,g){return[2]}
```

## prints {"mode":"copy"}: code

```
function f(x,g){return[({a:1})?.a+1]}
```
