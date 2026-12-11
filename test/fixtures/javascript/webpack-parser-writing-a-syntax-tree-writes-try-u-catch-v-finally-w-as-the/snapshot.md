## tokenizes: tokens

```
try[0,3] {[4,5] name[6,7] ([7,8] )[8,9] }[10,11] catch[12,17] ([18,19] {[19,20] name[21,22] }[23,24] )[24,25] {[26,27] }[27,28] finally[29,36] {[37,38] name[39,40] ([40,41] )[41,42] }[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: TryStatement[0,44]
    block: BlockStatement[4,11]
      body: ExpressionStatement[6,9]
        expression: CallExpression[6,9]
          callee: Identifier[6,7] name="u"
    handler: CatchClause[12,28]
      param: ObjectPattern[19,24]
        properties: Property[21,22] shorthand kind="init"
          key: Identifier[21,22] name="v"
          value: Identifier[21,22] name="v"
      body: BlockStatement[26,28]
    finalizer: BlockStatement[37,44]
      body: ExpressionStatement[39,42]
        expression: CallExpression[39,42]
          callee: Identifier[39,40] name="w"
```

## prints {"mode":"beautify"}: code

```
try {
  u();
} catch ({ v }) {} finally {
  w();
}
```

## prints {"mode":"minify"}: code

```
try{u()}catch({v}){}finally{w()}
```

## prints {"mode":"copy"}: code

```
try { u() } catch ({ v }) {} finally { w() }
```
