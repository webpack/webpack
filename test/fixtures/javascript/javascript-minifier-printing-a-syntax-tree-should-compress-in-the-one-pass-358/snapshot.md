## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] while[13,18] ([18,19] num[19,20] )[20,21] name[21,22] ([22,23] )[23,24] }[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: FunctionDeclaration[0,25]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,25]
      body: WhileStatement[13,24]
        test: Literal[19,20] value=1 raw="1"
        body: ExpressionStatement[21,24]
          expression: CallExpression[21,24]
            callee: Identifier[21,22] name="g"
```

## prints {"mode":"beautify"}: code

```
function f() {
  while (1) g();
}
```

## prints {"mode":"minify"}: code

```
function f(){while(1)g()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){for(;;)g()}
```

## prints {"mode":"copy"}: code

```
function f(){while(1)g()}
```
