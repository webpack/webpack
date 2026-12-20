## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] ([23,24] {[24,25] name[25,26] :[26,27] num[27,28] }[28,29] )[29,30] .[30,31] name[31,32] +/-[32,33] num[33,34] ][34,35] }[35,36] end=36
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
          elements: BinaryExpression[23,34] operator="+"
            left: MemberExpression[23,32]
              object: ObjectExpression[24,29]
                properties: Property[25,28] kind="init"
                  key: Identifier[25,26] name="a"
                  value: Literal[27,28] value=1 raw="1"
              property: Identifier[31,32] name="a"
            right: Literal[33,34] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(x, g) {
  return [{ a: 1 }.a + 1];
}
```

## prints {"mode":"minify"}: code

```
function f(x,g){return[{a:1}.a+1]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x,g){return[2]}
```

## prints {"mode":"copy"}: code

```
function f(x,g){return[({a:1}).a+1]}
```
