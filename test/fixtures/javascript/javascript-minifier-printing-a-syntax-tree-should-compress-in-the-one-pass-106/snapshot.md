## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[15,17] ([18,19] name[19,20] )[20,21] name[22,23] ([23,24] )[24,25] ;[25,26] else[27,31] name[32,33] ([33,34] )[34,35] }[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: FunctionDeclaration[0,37]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,37]
      body: IfStatement[15,35]
        test: Identifier[19,20] name="a"
        consequent: ExpressionStatement[22,26]
          expression: CallExpression[22,25]
            callee: Identifier[22,23] name="x"
        alternate: ExpressionStatement[32,35]
          expression: CallExpression[32,35]
            callee: Identifier[32,33] name="y"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  if (a) x(); else y();
}
```

## prints {"mode":"minify"}: code

```
function f(a){if(a)x();else y()}
```

## prints {"mode":"minify","compress":{"toplevel":false,"conditionals":false},"mangle":{"toplevel":false}}: code

```
function f(f){if(f)x();else y()}
```

## prints {"mode":"copy"}: code

```
function f(a){ if (a) x(); else y() }
```
