## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] while[13,18] ([18,19] !/~[19,20] num[20,21] )[21,22] name[22,23] ([23,24] )[24,25] }[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: FunctionDeclaration[0,26]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,26]
      body: WhileStatement[13,25]
        test: UnaryExpression[19,21] prefix operator="!"
          argument: Literal[20,21] value=0 raw="0"
        body: ExpressionStatement[22,25]
          expression: CallExpression[22,25]
            callee: Identifier[22,23] name="g"
```

## prints {"mode":"beautify"}: code

```
function f() {
  while (!0) g();
}
```

## prints {"mode":"minify"}: code

```
function f(){while(!0)g()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){for(;;)g()}
```

## prints {"mode":"copy"}: code

```
function f(){while(!0)g()}
```
