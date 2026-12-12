## tokenizes: tokens

```
debugger[0,8] ;[8,9] name[9,10] ([10,11] )[11,12] ;[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body[0]: DebuggerStatement[0,9]
  body[1]: ExpressionStatement[9,13]
    expression: CallExpression[9,12]
      callee: Identifier[9,10] name="f"
```

## prints {"mode":"beautify"}: code

```
debugger;
f();
```

## prints {"mode":"minify"}: code

```
debugger;f();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
f();
```

## prints {"mode":"minify","compress":{"drop_debugger":false},"mangle":false}: code

```
debugger;f();
```

## prints {"mode":"copy"}: code

```
debugger;f();
```
