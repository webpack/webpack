## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[15,17] ([18,19] num[19,20] )[20,21] name[22,23] ([23,24] )[24,25] }[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: FunctionDeclaration[0,27]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,27]
      body: IfStatement[15,25]
        test: Literal[19,20] value=0 raw="0"
        consequent: ExpressionStatement[22,25]
          expression: CallExpression[22,25]
            callee: Identifier[22,23] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  if (0) x();
}
```

## prints {"mode":"minify"}: code

```
function f(a){if(0)x()}
```

## prints {"mode":"minify","compress":{"toplevel":false,"dead_code":false},"mangle":{"toplevel":false}}: code

```
function f(f){0&&x()}
```

## prints {"mode":"copy"}: code

```
function f(a){ if (0) x() }
```
