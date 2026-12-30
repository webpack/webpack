## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] name[17,18] )[18,19] return[19,25] ;[25,26] name[26,27] ([27,28] )[28,29] }[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: FunctionDeclaration[0,30]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,30]
      body[0]: IfStatement[14,26]
        test: Identifier[17,18] name="a"
        consequent: ReturnStatement[19,26]
      body[1]: ExpressionStatement[26,29]
        expression: CallExpression[26,29]
          callee: Identifier[26,27] name="g"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  if (a) return;
  g();
}
```

## prints {"mode":"minify"}: code

```
function f(a){if(a)return;g()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(f){f||g()}
```

## prints {"mode":"copy"}: code

```
function f(a){if(a)return;g()}
```
