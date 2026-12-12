## tokenizes: tokens

```
try[0,3] {[4,5] }[6,7] catch[8,13] ([14,15] name[15,16] )[16,17] {[18,19] name[20,23] ([23,24] name[24,25] )[25,26] }[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: TryStatement[0,28]
    block: BlockStatement[4,7]
    handler: CatchClause[8,28]
      param: Identifier[15,16] name="e"
      body: BlockStatement[18,28]
        body: ExpressionStatement[20,26]
          expression: CallExpression[20,26]
            callee: Identifier[20,23] name="say"
            arguments: Identifier[24,25] name="e"
```

## prints {"mode":"beautify"}: code

```
try {} catch (e) {
  say(e);
}
```

## prints {"mode":"minify"}: code

```
try{}catch(e){say(e)}
```

## prints {"mode":"copy"}: code

```
try { } catch (e) { say(e) }

```
