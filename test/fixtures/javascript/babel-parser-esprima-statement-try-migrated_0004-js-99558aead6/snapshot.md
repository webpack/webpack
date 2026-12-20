## tokenizes: tokens

```
try[0,3] {[4,5] }[6,7] finally[8,15] {[16,17] name[18,25] ([25,26] name[26,31] )[31,32] }[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: TryStatement[0,34]
    block: BlockStatement[4,7]
    finalizer: BlockStatement[16,34]
      body: ExpressionStatement[18,32]
        expression: CallExpression[18,32]
          callee: Identifier[18,25] name="cleanup"
          arguments: Identifier[26,31] name="stuff"
```

## prints {"mode":"beautify"}: code

```
try {} finally {
  cleanup(stuff);
}
```

## prints {"mode":"minify"}: code

```
try{}finally{cleanup(stuff)}
```

## prints {"mode":"copy"}: code

```
try { } finally { cleanup(stuff) }

```
