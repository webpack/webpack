## tokenizes: tokens

```
try[0,3] {[4,5] name[6,7] }[8,9] catch[10,15] ([16,17] name[17,18] )[18,19] {[20,21] name[22,23] }[24,25] name[26,32] :[32,33] {[34,35] }[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body[0]: TryStatement[0,25]
    block: BlockStatement[4,9]
      body: ExpressionStatement[6,7]
        expression: Identifier[6,7] name="a"
    handler: CatchClause[10,25]
      param: Identifier[17,18] name="e"
      body: BlockStatement[20,25]
        body: ExpressionStatement[22,23]
          expression: Identifier[22,23] name="b"
  body[1]: LabeledStatement[26,36]
    label: Identifier[26,32] name="catch2"
    body: BlockStatement[34,36]
```

## prints {"mode":"beautify"}: code

```
try {
  a;
} catch (e) {
  b;
}
catch2: {}
```

## prints {"mode":"minify"}: code

```
try{a}catch(e){b}catch2:{}
```

## prints {"mode":"copy"}: code

```
try { a } catch (e) { b } catch2: {}
```
