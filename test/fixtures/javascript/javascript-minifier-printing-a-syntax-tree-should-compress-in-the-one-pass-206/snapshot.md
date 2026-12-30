## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] name[17,18] )[18,19] {[19,20] ;[20,21] }[21,22] else[22,26] name[27,28] ([28,29] )[29,30] }[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: FunctionDeclaration[0,31]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,31]
      body: IfStatement[14,30]
        test: Identifier[17,18] name="a"
        consequent: BlockStatement[19,22]
          body: EmptyStatement[20,21]
        alternate: ExpressionStatement[27,30]
          expression: CallExpression[27,30]
            callee: Identifier[27,28] name="g"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  if (a) {} else g();
}
```

## prints {"mode":"minify"}: code

```
function f(a){if(a){}else g()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(f){f||g()}
```

## prints {"mode":"copy"}: code

```
function f(a){if(a){;}else g()}
```
