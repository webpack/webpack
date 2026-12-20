## tokenizes: tokens

```
try[0,3] {[4,5] true[6,10] }[11,12] catch[13,18] ([19,20] name[20,21] )[21,22] {[23,24] var[25,28] name[29,32] ;[32,33] name[34,37] ([37,38] )[38,39] }[40,41] finally[42,49] {[50,51] name[52,55] ([55,56] )[56,57] }[58,59] end=60
```

## parses: tree

```
Program[0,60] sourceType="module"
  body: TryStatement[0,59]
    block: BlockStatement[4,12]
      body: ExpressionStatement[6,10]
        expression: Literal[6,10] value=true raw="true"
    handler: CatchClause[13,41]
      param: Identifier[20,21] name="e"
      body: BlockStatement[23,41]
        body[0]: VariableDeclaration[25,33] kind="var"
          declarations: VariableDeclarator[29,32]
            id: Identifier[29,32] name="foo"
        body[1]: ExpressionStatement[34,39]
          expression: CallExpression[34,39]
            callee: Identifier[34,37] name="bar"
    finalizer: BlockStatement[50,59]
      body: ExpressionStatement[52,57]
        expression: CallExpression[52,57]
          callee: Identifier[52,55] name="baz"
```

## prints {"mode":"beautify"}: code

```
try {
  true;
} catch (e) {
  var foo;
  bar();
} finally {
  baz();
}
```

## prints {"mode":"minify"}: code

```
try{true}catch(e){var foo;bar()}finally{baz()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var foo;baz();
```

## prints {"mode":"copy"}: code

```
try { true } catch (e) { var foo; bar() } finally { baz() }

```
