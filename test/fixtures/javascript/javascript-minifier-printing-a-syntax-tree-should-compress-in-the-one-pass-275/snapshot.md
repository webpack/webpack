## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] name[17,18] )[18,19] return[19,25] ;[25,26] name[26,27] :[27,28] name[28,29] ([29,30] )[30,31] }[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: FunctionDeclaration[0,32]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,32]
      body[0]: IfStatement[14,26]
        test: Identifier[17,18] name="a"
        consequent: ReturnStatement[19,26]
      body[1]: LabeledStatement[26,31]
        label: Identifier[26,27] name="l"
        body: ExpressionStatement[28,31]
          expression: CallExpression[28,31]
            callee: Identifier[28,29] name="g"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  if (a) return;
  l: g();
}
```

## prints {"mode":"minify"}: code

```
function f(a){if(a)return;l:g()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(f){if(!f){g()}}
```

## prints {"mode":"copy"}: code

```
function f(a){if(a)return;l:g()}
```
