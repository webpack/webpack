## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] ([23,24] {[24,25] num[25,26] :[26,27] num[27,28] }[28,29] )[29,30] [[30,31] num[31,32] ][32,33] [[33,34] num[34,35] ][35,36] +/-[36,37] num[37,38] ][38,39] }[39,40] end=40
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
          elements: BinaryExpression[23,38] operator="+"
            left: MemberExpression[23,36] computed
              object: MemberExpression[23,33] computed
                object: ObjectExpression[24,29]
                  properties: Property[25,28] kind="init"
                    key: Literal[25,26] value=0 raw="0"
                    value: Literal[27,28] value=1 raw="1"
                property: Literal[31,32] value=0 raw="0"
              property: Literal[34,35] value=1 raw="1"
            right: Literal[37,38] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(x, g) {
  return [{ 0: 1 }[0][1] + 1];
}
```

## prints {"mode":"minify"}: code

```
function f(x,g){return[{0:1}[0][1]+1]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x,g){return[1[1]+1]}
```

## prints {"mode":"copy"}: code

```
function f(x,g){return[({0:1})[0][1]+1]}
```
