## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] debugger[15,23] ;[23,24] name[25,26] ([26,27] )[27,28] }[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: FunctionDeclaration[0,30]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,30]
      body[0]: DebuggerStatement[15,24]
      body[1]: ExpressionStatement[25,28]
        expression: CallExpression[25,28]
          callee: Identifier[25,26] name="g"
```

## prints {"mode":"beautify"}: code

```
function f() {
  debugger;
  g();
}
```

## prints {"mode":"minify"}: code

```
function f(){debugger;g()}
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
function f(){g()}
```

## prints {"mode":"minify","compress":{"dropDebugger":false},"mangle":{}}: code

```
function f(){debugger;g()}
```

## prints {"mode":"minify","compress":{"drop_debugger":false},"mangle":{}}: code

```
function f(){debugger;g()}
```

## prints {"mode":"copy"}: code

```
function f() { debugger; g() }
```
