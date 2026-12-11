## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] ([23,24] {[24,25] [[25,26] null[26,30] ][30,31] :[31,32] num[32,33] }[33,34] )[34,35] .[35,36] name[36,37] ][37,38] }[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: FunctionDeclaration[0,39]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="g"
    body: BlockStatement[15,39]
      body: ReturnStatement[16,38]
        argument: ArrayExpression[22,38]
          elements: MemberExpression[23,37]
            object: ObjectExpression[24,34]
              properties: Property[25,33] computed kind="init"
                key: Literal[26,30] raw="null"
                value: Literal[32,33] value=1 raw="1"
            property: Identifier[36,37] name="a"
```

## prints {"mode":"beautify"}: code

```
function f(x, g) {
  return [{ [null]: 1 }.a];
}
```

## prints {"mode":"minify"}: code

```
function f(x,g){return[{[null]:1}.a]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x,g){return[void 0]}
```

## prints {"mode":"copy"}: code

```
function f(x,g){return[({[null]:1}).a]}
```
