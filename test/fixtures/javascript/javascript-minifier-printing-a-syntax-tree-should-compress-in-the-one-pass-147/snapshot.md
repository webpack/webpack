## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] return[16,22] [[23,24] typeof[24,30] ([31,32] function[32,40] ([41,42] )[42,43] {[44,45] return[46,52] name[53,64] }[65,66] )[66,67] ([67,68] )[68,69] ,[69,70] delete[71,77] ([78,79] ([79,80] )[80,81] =>[82,84] name[85,86] .[86,87] name[87,88] )[88,89] ([89,90] )[90,91] ,[91,92] ([93,94] ([94,95] name[95,96] )[96,97] =>[98,100] name[101,102] .[102,103] name[103,104] )[104,105] ([105,106] name[106,107] )[107,108] ([108,109] )[109,110] ][110,111] }[112,113] end=113
```

## parses: tree

```
Program[0,113] sourceType="module"
  body: FunctionDeclaration[0,113]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="o"
    body: BlockStatement[14,113]
      body: ReturnStatement[16,111]
        argument: ArrayExpression[23,111]
          elements[0]: UnaryExpression[24,69] prefix operator="typeof"
            argument: CallExpression[31,69]
              callee: FunctionExpression[32,66]
                body: BlockStatement[44,66]
                  body: ReturnStatement[46,64]
                    argument: Identifier[53,64] name="undeclaredX"
          elements[1]: UnaryExpression[71,91] prefix operator="delete"
            argument: CallExpression[78,91]
              callee: ArrowFunctionExpression[79,88] expression
                body: MemberExpression[85,88]
                  object: Identifier[85,86] name="o"
                  property: Identifier[87,88] name="p"
          elements[2]: CallExpression[93,110]
            callee: CallExpression[93,108]
              callee: ArrowFunctionExpression[94,104] expression
                params: Identifier[95,96] name="x"
                body: MemberExpression[101,104]
                  object: Identifier[101,102] name="x"
                  property: Identifier[103,104] name="m"
              arguments: Identifier[106,107] name="o"
```

## prints {"mode":"beautify"}: code

```
function f(o) {
  return [
    typeof function () {
      return undeclaredX;
    }(),
    delete (() => o.p)(),
    ((x) => x.m)(o)()
  ];
}
```

## prints {"mode":"minify"}: code

```
function f(o){return[typeof function(){return undeclaredX}(),delete(()=>o.p)(),(x=>x.m)(o)()]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(e){return[typeof(0,undeclaredX),(e.p,!0),(0,e.m)()]}
```

## prints {"mode":"copy"}: code

```
function f(o) { return [typeof (function () { return undeclaredX })(), delete (() => o.p)(), ((x) => x.m)(o)()] }
```
