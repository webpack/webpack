## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] ([23,24] {[24,25] name[25,26] :[26,27] num[27,28] }[28,29] )[29,30] [[30,31] name[31,32] ][32,33] ][33,34] }[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: FunctionDeclaration[0,35]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="g"
    body: BlockStatement[15,35]
      body: ReturnStatement[16,34]
        argument: ArrayExpression[22,34]
          elements: MemberExpression[23,33] computed
            object: ObjectExpression[24,29]
              properties: Property[25,28] kind="init"
                key: Identifier[25,26] name="a"
                value: Literal[27,28] value=1 raw="1"
            property: Identifier[31,32] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(x, g) {
  return [{ a: 1 }[x]];
}
```

## prints {"mode":"minify"}: code

```
function f(x,g){return[{a:1}[x]]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x,g){return[{a:1}[x]]}
```

## prints {"mode":"copy"}: code

```
function f(x,g){return[({a:1})[x]]}
```
