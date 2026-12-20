## tokenizes: tokens

```
try[0,3] {[4,5] name[6,12] ([12,13] )[13,14] ;[14,15] }[16,17] catch[18,23] ([24,25] name[25,26] )[26,27] {[28,29] name[30,33] ([33,34] name[34,35] )[35,36] }[37,38] finally[39,46] {[47,48] name[49,56] ([56,57] name[57,62] )[62,63] }[64,65] end=66
```

## parses: tree

```
Program[0,66] sourceType="module"
  body: TryStatement[0,65]
    block: BlockStatement[4,17]
      body: ExpressionStatement[6,15]
        expression: CallExpression[6,14]
          callee: Identifier[6,12] name="doThat"
    handler: CatchClause[18,38]
      param: Identifier[25,26] name="e"
      body: BlockStatement[28,38]
        body: ExpressionStatement[30,36]
          expression: CallExpression[30,36]
            callee: Identifier[30,33] name="say"
            arguments: Identifier[34,35] name="e"
    finalizer: BlockStatement[47,65]
      body: ExpressionStatement[49,63]
        expression: CallExpression[49,63]
          callee: Identifier[49,56] name="cleanup"
          arguments: Identifier[57,62] name="stuff"
```

## prints {"mode":"beautify"}: code

```
try {
  doThat();
} catch (e) {
  say(e);
} finally {
  cleanup(stuff);
}
```

## prints {"mode":"minify"}: code

```
try{doThat()}catch(e){say(e)}finally{cleanup(stuff)}
```

## prints {"mode":"copy"}: code

```
try { doThat(); } catch (e) { say(e) } finally { cleanup(stuff) }

```
