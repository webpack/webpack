## tokenizes: tokens

```
name[0,9] :[9,10] while[11,16] ([17,18] true[18,22] )[22,23] {[24,25] continue[26,34] name[35,44] ;[44,45] }[46,47] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: LabeledStatement[0,47]
    label: Identifier[0,9] name="__proto__"
    body: WhileStatement[11,47]
      test: Literal[18,22] value=true raw="true"
      body: BlockStatement[24,47]
        body: ContinueStatement[26,45]
          label: Identifier[35,44] name="__proto__"
```

## prints {"mode":"beautify"}: code

```
__proto__: while (true) {
  continue __proto__;
}
```

## prints {"mode":"minify"}: code

```
__proto__:while(true){continue __proto__}
```

## prints {"mode":"copy"}: code

```
__proto__: while (true) { continue __proto__; }

```
