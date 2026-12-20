## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] ([23,24] {[24,25] name[25,28] name[29,30] ([30,31] )[31,32] {[32,33] return[33,39] num[40,41] }[41,42] }[42,43] )[43,44] .[44,45] name[45,46] ][46,47] }[47,48] end=48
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
          elements: MemberExpression[23,46]
            object: ObjectExpression[24,43]
              properties: Property[25,42] kind="get"
                key: Identifier[29,30] name="a"
                value: FunctionExpression[30,42]
                  body: BlockStatement[32,42]
                    body: ReturnStatement[33,41]
                      argument: Literal[40,41] value=1 raw="1"
            property: Identifier[45,46] name="a"
```

## prints {"mode":"beautify"}: code

```
function f(x, g) {
  return [
    {
      get a() {
        return 1;
      },
    }.a
  ];
}
```

## prints {"mode":"minify"}: code

```
function f(x,g){return[{get a(){return 1}}.a]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x,g){return[{get a(){return 1}}.a]}
```

## prints {"mode":"copy"}: code

```
function f(x,g){return[({get a(){return 1}}).a]}
```
