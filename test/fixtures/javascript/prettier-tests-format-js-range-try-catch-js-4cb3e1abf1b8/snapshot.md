## tokenizes: tokens

```
try[0,3] {[4,5] }[5,6] catch[7,12] ([13,14] name[14,17] )[17,18] {[19,20] }[20,21] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: TryStatement[0,21]
    block: BlockStatement[4,6]
    handler: CatchClause[7,21]
      param: Identifier[14,17] name="err"
      body: BlockStatement[19,21]
```

## prints {"mode":"beautify"}: code

```
try {} catch (err) {}
```

## prints {"mode":"minify"}: code

```
try{}catch(err){}
```

## prints {"mode":"copy"}: code

```
try {}
catch (err) {}

```
