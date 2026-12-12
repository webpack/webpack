## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] ([23,24] {[24,25] name[25,26] }[26,27] )[27,28] .[28,29] name[29,30] ][30,31] }[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: FunctionDeclaration[0,32]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="g"
    body: BlockStatement[15,32]
      body: ReturnStatement[16,31]
        argument: ArrayExpression[22,31]
          elements: MemberExpression[23,30]
            object: ObjectExpression[24,27]
              properties: Property[25,26] shorthand kind="init"
                key: Identifier[25,26] name="x"
                value: Identifier[25,26] name="x"
            property: Identifier[29,30] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(x, g) {
  return [{ x: x }.x];
}
```

## prints {"mode":"minify"}: code

```
function f(x,g){return[{x:x}.x]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x,g){return[x]}
```

## prints {"mode":"copy"}: code

```
function f(x,g){return[({x}).x]}
```
