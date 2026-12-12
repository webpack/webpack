## tokenizes: tokens

```
try[0,3] {[4,5] true[6,10] }[11,12] catch[13,18] ([19,20] name[20,21] )[21,22] {[23,24] true[25,29] }[30,31] finally[32,39] {[40,41] true[42,46] }[47,48] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: TryStatement[0,48]
    block: BlockStatement[4,12]
      body: ExpressionStatement[6,10]
        expression: Literal[6,10] value=true raw="true"
    handler: CatchClause[13,31]
      param: Identifier[20,21] name="e"
      body: BlockStatement[23,31]
        body: ExpressionStatement[25,29]
          expression: Literal[25,29] value=true raw="true"
    finalizer: BlockStatement[40,48]
      body: ExpressionStatement[42,46]
        expression: Literal[42,46] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
try {
  true;
} catch (e) {
  true;
} finally {
  true;
}
```

## prints {"mode":"minify"}: code

```
try{true}catch(e){true}finally{true}
```

## prints {"mode":"copy"}: code

```
try { true } catch (e) { true } finally { true }

```
