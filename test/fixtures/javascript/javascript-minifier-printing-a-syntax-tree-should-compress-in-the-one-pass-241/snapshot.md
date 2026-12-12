## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] !/~[17,18] name[18,19] )[19,20] name[20,21] ([21,22] )[22,23] ;[23,24] else[24,28] name[29,30] ([30,31] )[31,32] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: FunctionDeclaration[0,33]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,33]
      body: IfStatement[14,32]
        test: UnaryExpression[17,19] prefix operator="!"
          argument: Identifier[18,19] name="a"
        consequent: ExpressionStatement[20,24]
          expression: CallExpression[20,23]
            callee: Identifier[20,21] name="b"
        alternate: ExpressionStatement[29,32]
          expression: CallExpression[29,32]
            callee: Identifier[29,30] name="c"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  if (!a) b(); else c();
}
```

## prints {"mode":"minify"}: code

```
function f(a){if(!a)b();else c()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(f){f?c():b()}
```

## prints {"mode":"copy"}: code

```
function f(a){if(!a)b();else c()}
```
