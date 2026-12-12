## tokenizes: tokens

```
try[0,3] {[4,5] }[6,7] catch[8,13] ([14,15] {[15,16] }[16,17] )[17,18] {[19,20] }[20,21] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: TryStatement[0,21]
    block: BlockStatement[4,7]
    handler: CatchClause[8,21]
      param: ObjectPattern[15,17]
      body: BlockStatement[19,21]
```

## prints {"mode":"beautify"}: code

```
try {} catch ({}) {}
```

## prints {"mode":"minify"}: code

```
try{}catch({}){}
```

## prints {"mode":"copy"}: code

```
try { } catch ({}) {}

```
