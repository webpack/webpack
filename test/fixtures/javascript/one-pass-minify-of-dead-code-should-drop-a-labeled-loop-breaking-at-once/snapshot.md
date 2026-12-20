## tokenizes: tokens

```
name[0,4] :[4,5] while[6,11] ([12,13] true[13,17] )[17,18] {[19,20] break[22,27] name[28,32] ;[32,33] }[34,35] name[36,41] :[41,42] name[43,48] :[48,49] for[50,53] ([54,55] ;[55,56] ;[56,57] )[57,58] break[59,64] name[65,70] ;[70,71] end=72
```

## parses: tree

```
Program[0,72] sourceType="module"
  body[0]: LabeledStatement[0,35]
    label: Identifier[0,4] name="done"
    body: WhileStatement[6,35]
      test: Literal[13,17] value=true raw="true"
      body: BlockStatement[19,35]
        body: BreakStatement[22,33]
          label: Identifier[28,32] name="done"
  body[1]: LabeledStatement[36,71]
    label: Identifier[36,41] name="outer"
    body: LabeledStatement[43,71]
      label: Identifier[43,48] name="inner"
      body: ForStatement[50,71]
        body: BreakStatement[59,71]
          label: Identifier[65,70] name="inner"
```

## prints {"mode":"beautify"}: code

```
done: while (true) {
  break done;
}
outer: inner: for (;;) break inner;
```

## prints {"mode":"minify"}: code

```
done:while(true){break done}outer:inner:for(;;)break inner;
```

## prints {"mode":"copy"}: code

```
done: while (true) {
	break done;
}
outer: inner: for (;;) break inner;

```
