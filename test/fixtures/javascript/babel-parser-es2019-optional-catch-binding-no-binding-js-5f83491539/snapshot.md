## tokenizes: tokens

```
try[0,3] {[4,5] }[7,8] catch[9,14] {[15,16] }[20,21] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: TryStatement[0,21]
    block: BlockStatement[4,8]
    handler: CatchClause[9,21]
      body: BlockStatement[15,21]
```

## prints {"mode":"beautify"}: code

```
try {} catch {}
```

## prints {"mode":"minify"}: code

```
try{}catch{}
```

## prints {"mode":"copy"}: code

```
try {

}
catch {
  
}

```
