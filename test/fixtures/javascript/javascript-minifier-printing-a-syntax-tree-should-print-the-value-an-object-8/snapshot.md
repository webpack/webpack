## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] ([23,24] {[24,25] name[25,26] :[26,27] num[27,28] ,[28,29] name[29,30] :[30,31] num[31,32] }[32,33] )[33,34] .[34,35] name[35,36] ][36,37] }[37,38] end=38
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
          elements: MemberExpression[23,36]
            object: ObjectExpression[24,33]
              properties[0]: Property[25,28] kind="init"
                key: Identifier[25,26] name="a"
                value: Literal[27,28] value=1 raw="1"
              properties[1]: Property[29,32] kind="init"
                key: Identifier[29,30] name="a"
                value: Literal[31,32] value=2 raw="2"
            property: Identifier[35,36] name="a"
```

## prints {"mode":"beautify"}: code

```
function f(x, g) {
  return [{ a: 1, a: 2 }.a];
}
```

## prints {"mode":"minify"}: code

```
function f(x,g){return[{a:1,a:2}.a]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x,g){return[2]}
```

## prints {"mode":"copy"}: code

```
function f(x,g){return[({a:1,a:2}).a]}
```
