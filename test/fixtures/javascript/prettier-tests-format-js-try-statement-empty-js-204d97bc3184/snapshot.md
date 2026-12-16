## tokenizes: tokens

```
try[0,3] {[4,5] }[6,7] catch[8,13] ([14,15] name[15,16] )[16,17] {[18,19] }[20,21] finally[22,29] {[30,31] }[32,33] try[35,38] {[39,40] }[41,42] catch[43,48] ([49,50] name[50,51] )[51,52] {[53,54] }[55,56] end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body[0]: TryStatement[0,33]
    block: BlockStatement[4,7]
    handler: CatchClause[8,21]
      param: Identifier[15,16] name="e"
      body: BlockStatement[18,21]
    finalizer: BlockStatement[30,33]
  body[1]: TryStatement[35,56]
    block: BlockStatement[39,42]
    handler: CatchClause[43,56]
      param: Identifier[50,51] name="e"
      body: BlockStatement[53,56]
```

## prints {"mode":"beautify"}: code

```
try {} catch (e) {} finally {}

try {} catch (e) {}
```

## prints {"mode":"minify"}: code

```
try{}catch(e){}finally{}try{}catch(e){}
```

## prints {"mode":"copy"}: code

```
try {
} catch (e) {
}
finally {
}

try {
} catch (e) {
}

```
