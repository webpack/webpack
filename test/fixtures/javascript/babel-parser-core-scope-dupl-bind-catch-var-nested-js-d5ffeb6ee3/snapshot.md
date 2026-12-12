## tokenizes: tokens

```
try[0,3] {[4,5] }[6,7] catch[8,13] ([14,15] name[15,18] )[18,19] {[20,21] try[24,27] {[28,29] }[32,33] catch[34,39] ([40,41] name[41,42] )[42,43] {[44,45] var[50,53] name[54,57] ;[57,58] }[61,62] }[63,64] end=65
```

## parses: tree

```
Program[0,65] sourceType="module"
  body: TryStatement[0,64]
    block: BlockStatement[4,7]
    handler: CatchClause[8,64]
      param: Identifier[15,18] name="foo"
      body: BlockStatement[20,64]
        body: TryStatement[24,62]
          block: BlockStatement[28,33]
          handler: CatchClause[34,62]
            param: Identifier[41,42] name="_"
            body: BlockStatement[44,62]
              body: VariableDeclaration[50,58] kind="var"
                declarations: VariableDeclarator[54,57]
                  id: Identifier[54,57] name="foo"
```

## prints {"mode":"beautify"}: code

```
try {} catch (foo) {
  try {} catch (_) {
    var foo;
  }
}
```

## prints {"mode":"minify"}: code

```
try{}catch(foo){try{}catch(_){var foo}}
```

## prints {"mode":"copy"}: code

```
try {
} catch (foo) {
  try {
  } catch (_) {
    var foo;
  }
}

```
