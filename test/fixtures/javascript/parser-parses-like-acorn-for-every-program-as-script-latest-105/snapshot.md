## tokenizes: tokens

```
try[0,3] {[4,5] }[5,6] catch[7,12] ([13,14] name[14,15] )[15,16] {[17,18] var[19,22] name[23,24] ;[24,25] }[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: TryStatement[0,27]
    block: BlockStatement[4,6]
    handler: CatchClause[7,27]
      param: Identifier[14,15] name="e"
      body: BlockStatement[17,27]
        body: VariableDeclaration[19,25] kind="var"
          declarations: VariableDeclarator[23,24]
            id: Identifier[23,24] name="e"
```

## prints {"mode":"beautify"}: code

```
try {} catch (e) {
  var e;
}
```

## prints {"mode":"minify"}: code

```
try{}catch(e){var e}
```

## prints {"mode":"copy"}: code

```
try {} catch (e) { var e; }
```
