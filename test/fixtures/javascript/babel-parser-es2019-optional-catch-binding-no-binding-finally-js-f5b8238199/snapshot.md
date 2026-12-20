## tokenizes: tokens

```
try[0,3] {[4,5] }[7,8] catch[9,14] {[15,16] }[18,19] finally[20,27] {[28,29] }[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: TryStatement[0,34]
    block: BlockStatement[4,8]
    handler: CatchClause[9,19]
      body: BlockStatement[15,19]
    finalizer: BlockStatement[28,34]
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
