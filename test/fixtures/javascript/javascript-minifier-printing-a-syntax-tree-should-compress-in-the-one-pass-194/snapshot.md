## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] if[13,15] ([15,16] num[16,17] ??[17,19] name[19,20] ([20,21] )[21,22] )[22,23] name[23,24] ([24,25] )[25,26] }[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: FunctionDeclaration[0,27]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,27]
      body: IfStatement[13,26]
        test: LogicalExpression[16,22] operator="??"
          left: Literal[16,17] value=1 raw="1"
          right: CallExpression[19,22]
            callee: Identifier[19,20] name="x"
        consequent: ExpressionStatement[23,26]
          expression: CallExpression[23,26]
            callee: Identifier[23,24] name="g"
```

## prints {"mode":"beautify"}: code

```
function f() {
  if (1 ?? x()) g();
}
```

## prints {"mode":"minify"}: code

```
function f(){if(1??x())g()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){g()}
```

## prints {"mode":"copy"}: code

```
function f(){if(1??x())g()}
```
