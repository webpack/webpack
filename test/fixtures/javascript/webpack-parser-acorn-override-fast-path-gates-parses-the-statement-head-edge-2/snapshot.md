## tokenizes: tokens

```
try[0,3] {[4,5] name[6,7] ([7,8] )[8,9] }[10,11] catch[12,17] {[18,19] name[20,21] ([21,22] )[22,23] }[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: TryStatement[0,25]
    block: BlockStatement[4,11]
      body: ExpressionStatement[6,9]
        expression: CallExpression[6,9]
          callee: Identifier[6,7] name="f"
    handler: CatchClause[12,25]
      body: BlockStatement[18,25]
        body: ExpressionStatement[20,23]
          expression: CallExpression[20,23]
            callee: Identifier[20,21] name="g"
```

## prints {"mode":"beautify"}: code

```
try {
  f();
} catch {
  g();
}
```

## prints {"mode":"minify"}: code

```
try{f()}catch{g()}
```

## parses {"entry":"parse","options":{"ecmaVersion":"latest","sourceType":"script","comments":false,"allowHashBang":false,"allowReturnOutsideFunction":false,"ranges":true}}: estree

```
Program[0,25](body=[TryStatement[0,25](block=BlockStatement[4,11](body=[ExpressionStatement[6,9](expression=CallExpression[6,9](callee=Identifier[6,7](name="f") arguments=[] optional=false))]) handler=CatchClause[12,25](param=null body=BlockStatement[18,25](body=[ExpressionStatement[20,23](expression=CallExpression[20,23](callee=Identifier[20,21](name="g") arguments=[] optional=false))])) finalizer=null)] sourceType="script")
```

## prints {"mode":"copy"}: code

```
try { f() } catch { g() }
```
