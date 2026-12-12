## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] name[17,18] )[18,19] return[19,25] ;[25,26] do[26,28] name[29,30] ([30,31] )[31,32] ;[32,33] while[33,38] ([38,39] name[39,40] )[40,41] }[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: FunctionDeclaration[0,42]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,42]
      body[0]: IfStatement[14,26]
        test: Identifier[17,18] name="a"
        consequent: ReturnStatement[19,26]
      body[1]: DoWhileStatement[26,41]
        body: ExpressionStatement[29,33]
          expression: CallExpression[29,32]
            callee: Identifier[29,30] name="g"
        test: Identifier[39,40] name="a"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  if (a) return;
  do {
    g();
  } while (a);
}
```

## prints {"mode":"minify"}: code

```
function f(a){if(a)return;do{g()}while(a)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a){if(!a)do{g()}while(a)}
```

## prints {"mode":"copy"}: code

```
function f(a){if(a)return;do g();while(a)}
```
