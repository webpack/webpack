## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] name[17,18] )[18,19] for[19,22] ([22,23] ;[23,24] ;[24,25] )[25,26] break[26,31] ;[31,32] else[32,36] name[37,38] ([38,39] )[39,40] }[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: FunctionDeclaration[0,41]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,41]
      body: IfStatement[14,40]
        test: Identifier[17,18] name="a"
        consequent: ForStatement[19,32]
          body: BreakStatement[26,32]
        alternate: ExpressionStatement[37,40]
          expression: CallExpression[37,40]
            callee: Identifier[37,38] name="g"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  if (a) for (;;) break; else g();
}
```

## prints {"mode":"minify"}: code

```
function f(a){if(a)for(;;)break;else g()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(f){f||g()}
```

## prints {"mode":"copy"}: code

```
function f(a){if(a)for(;;)break;else g()}
```
