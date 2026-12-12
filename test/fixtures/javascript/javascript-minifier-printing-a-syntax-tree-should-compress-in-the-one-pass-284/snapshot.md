## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] return[14,20] [[20,21] ([21,22] name[22,23] ([23,24] )[24,25] ,[25,26] num[26,27] ,[27,28] name[28,29] ([29,30] )[30,31] )[31,32] ,[32,33] ([33,34] num[34,35] ,[35,36] name[36,37] )[37,38] .[38,39] name[39,40] ][40,41] }[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: FunctionDeclaration[0,42]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="x"
    body: BlockStatement[13,42]
      body: ReturnStatement[14,41]
        argument: ArrayExpression[20,41]
          elements[0]: SequenceExpression[22,31]
            expressions[0]: CallExpression[22,25]
              callee: Identifier[22,23] name="g"
            expressions[1]: Literal[26,27] value=0 raw="0"
            expressions[2]: CallExpression[28,31]
              callee: Identifier[28,29] name="h"
          elements[1]: MemberExpression[33,40]
            object: SequenceExpression[34,37]
              expressions[0]: Literal[34,35] value=0 raw="0"
              expressions[1]: Identifier[36,37] name="a"
            property: Identifier[39,40] name="b"
```

## prints {"mode":"beautify"}: code

```
function f(x) {
  return [(g(), 0, h()), (0, a).b];
}
```

## prints {"mode":"minify"}: code

```
function f(x){return[(g(),0,h()),(0,a).b]}
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":{"toplevel":false}}: code

```
function f(n){return[(g(),0,h()),(0,a).b]}
```

## prints {"mode":"copy"}: code

```
function f(x){return[(g(),0,h()),(0,a).b]}
```
