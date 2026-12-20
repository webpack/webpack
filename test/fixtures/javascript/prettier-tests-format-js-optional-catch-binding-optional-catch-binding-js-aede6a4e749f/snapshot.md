## tokenizes: tokens

```
try[0,3] {[4,5] }[7,8] catch[9,14] {[15,16] }[18,19] finally[20,27] {[28,29] }[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: TryStatement[0,32]
    block: BlockStatement[4,8]
    handler: CatchClause[9,19]
      body: BlockStatement[15,19]
    finalizer: BlockStatement[28,32]
```

## prints {"mode":"beautify"}: code

```
try {} catch {} finally {}
```

## prints {"mode":"minify"}: code

```
try{}catch{}finally{}
```

## prints {"mode":"copy"}: code

```
try {

}
catch {

}
finally {

}

```
