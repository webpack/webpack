## tokenizes: tokens

```
try[0,3] {[4,5] name[6,7] }[8,9] catch[10,15] ([16,17] {[17,18] name[19,26] }[27,28] )[28,29] {[30,31] name[32,33] }[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: TryStatement[0,35]
    block: BlockStatement[4,9]
      body: ExpressionStatement[6,7]
        expression: Identifier[6,7] name="a"
    handler: CatchClause[10,35]
      param: ObjectPattern[17,28]
        properties: Property[19,26] shorthand kind="init"
          key: Identifier[19,26] name="message"
          value: Identifier[19,26] name="message"
      body: BlockStatement[30,35]
        body: ExpressionStatement[32,33]
          expression: Identifier[32,33] name="b"
```

## prints {"mode":"beautify"}: code

```
try {
  a;
} catch ({ message }) {
  b;
}
```

## prints {"mode":"minify"}: code

```
try{a}catch({message}){b}
```

## prints {"mode":"copy"}: code

```
try { a } catch ({ message }) { b }
```
