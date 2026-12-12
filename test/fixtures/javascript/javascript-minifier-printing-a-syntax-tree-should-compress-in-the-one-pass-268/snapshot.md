## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] name[17,18] )[18,19] return[19,25] ;[25,26] for[26,29] ([29,30] ;[30,31] ;[31,32] )[32,33] name[33,34] ([34,35] )[35,36] }[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: FunctionDeclaration[0,37]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,37]
      body[0]: IfStatement[14,26]
        test: Identifier[17,18] name="a"
        consequent: ReturnStatement[19,26]
      body[1]: ForStatement[26,36]
        body: ExpressionStatement[33,36]
          expression: CallExpression[33,36]
            callee: Identifier[33,34] name="g"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  if (a) return;
  for (;;) g();
}
```

## prints {"mode":"minify"}: code

```
function f(a){if(a)return;for(;;)g()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(f){if(!f)for(;;)g()}
```

## prints {"mode":"copy"}: code

```
function f(a){if(a)return;for(;;)g()}
```
