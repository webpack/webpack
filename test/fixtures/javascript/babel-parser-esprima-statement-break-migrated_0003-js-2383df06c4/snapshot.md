## tokenizes: tokens

```
name[0,9] :[9,10] while[11,16] ([17,18] true[18,22] )[22,23] {[24,25] break[26,31] name[32,41] ;[41,42] }[43,44] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: LabeledStatement[0,44]
    label: Identifier[0,9] name="__proto__"
    body: WhileStatement[11,44]
      test: Literal[18,22] value=true raw="true"
      body: BlockStatement[24,44]
        body: BreakStatement[26,42]
          label: Identifier[32,41] name="__proto__"
```

## prints {"mode":"beautify"}: code

```
__proto__: while (true) {
  break __proto__;
}
```

## prints {"mode":"minify"}: code

```
__proto__:while(true){break __proto__}
```

## prints {"mode":"copy"}: code

```
__proto__: while (true) { break __proto__; }

```
