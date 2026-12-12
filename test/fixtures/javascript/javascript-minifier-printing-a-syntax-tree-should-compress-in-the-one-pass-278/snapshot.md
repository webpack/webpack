## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] name[17,18] )[18,19] {[19,20] if[20,22] ([22,23] !/~[23,24] name[24,25] )[25,26] name[26,27] ([27,28] )[28,29] ;[29,30] else[30,34] name[35,36] ([36,37] )[37,38] }[38,39] else[39,43] name[44,45] ([45,46] )[46,47] }[47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: FunctionDeclaration[0,48]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="x"
    body: BlockStatement[13,48]
      body: IfStatement[14,47]
        test: Identifier[17,18] name="x"
        consequent: BlockStatement[19,39]
          body: IfStatement[20,38]
            test: UnaryExpression[23,25] prefix operator="!"
              argument: Identifier[24,25] name="a"
            consequent: ExpressionStatement[26,30]
              expression: CallExpression[26,29]
                callee: Identifier[26,27] name="b"
            alternate: ExpressionStatement[35,38]
              expression: CallExpression[35,38]
                callee: Identifier[35,36] name="c"
        alternate: ExpressionStatement[44,47]
          expression: CallExpression[44,47]
            callee: Identifier[44,45] name="d"
```

## prints {"mode":"beautify"}: code

```
function f(x) {
  if (x) {
    if (!a) b(); else c();
  } else d();
}
```

## prints {"mode":"minify"}: code

```
function f(x){if(x){if(!a)b();else c()}else d()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(e){e?a?c():b():d()}
```

## prints {"mode":"copy"}: code

```
function f(x){if(x){if(!a)b();else c()}else d()}
```
