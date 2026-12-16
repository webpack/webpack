## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] name[18,19] )[19,20] {[20,21] if[22,24] ([25,26] name[26,27] )[27,28] name[29,30] ([30,31] )[31,32] ;[32,33] else[34,38] ([39,40] function[40,48] ([48,49] name[49,50] )[50,51] {[51,52] name[53,54] ([54,55] name[55,56] )[56,57] }[58,59] )[59,60] ([60,61] name[61,62] )[62,63] }[64,65] end=65
```

## parses: tree

```
Program[0,65] sourceType="module"
  body: ExportNamedDeclaration[0,65]
    declaration: FunctionDeclaration[7,65]
      id: Identifier[16,17] name="f"
      params: Identifier[18,19] name="e"
      body: BlockStatement[20,65]
        body: IfStatement[22,63]
          test: Identifier[26,27] name="a"
          consequent: ExpressionStatement[29,33]
            expression: CallExpression[29,32]
              callee: Identifier[29,30] name="b"
          alternate: ExpressionStatement[39,63]
            expression: CallExpression[39,63]
              callee: FunctionExpression[40,59]
                params: Identifier[49,50] name="e"
                body: BlockStatement[51,59]
                  body: ExpressionStatement[53,57]
                    expression: CallExpression[53,57]
                      callee: Identifier[53,54] name="g"
                      arguments: Identifier[55,56] name="e"
              arguments: Identifier[61,62] name="e"
```

## prints {"mode":"beautify"}: code

```
export function f(e) {
  if (a) b(); else (
    function (e) {
      g(e);
    }
  )(e);
}
```

## prints {"mode":"minify"}: code

```
export function f(e){if(a)b();else(function(e){g(e)})(e)}
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
export function f(e){a?b():g(e)}
```

## prints {"mode":"copy"}: code

```
export function f(e){ if (a) b(); else (function(e){ g(e) })(e) }
```
