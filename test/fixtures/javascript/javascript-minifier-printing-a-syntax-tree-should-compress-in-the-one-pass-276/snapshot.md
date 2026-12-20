## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] name[17,18] )[18,19] return[19,25] ;[25,26] if[26,28] ([28,29] num[29,30] )[30,31] name[31,32] ([32,33] )[33,34] }[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: FunctionDeclaration[0,35]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,35]
      body[0]: IfStatement[14,26]
        test: Identifier[17,18] name="a"
        consequent: ReturnStatement[19,26]
      body[1]: IfStatement[26,34]
        test: Literal[29,30] value=1 raw="1"
        consequent: ExpressionStatement[31,34]
          expression: CallExpression[31,34]
            callee: Identifier[31,32] name="g"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  if (a) return;
  if (1) g();
}
```

## prints {"mode":"minify"}: code

```
function f(a){if(a)return;if(1)g()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(f){if(!f)g()}
```

## prints {"mode":"copy"}: code

```
function f(a){if(a)return;if(1)g()}
```
