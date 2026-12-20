## tokenizes: tokens

```
name[0,5] :[5,6] while[7,12] ([13,14] true[14,18] )[18,19] break[20,25] name[26,31] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: LabeledStatement[0,31]
    label: Identifier[0,5] name="start"
    body: WhileStatement[7,31]
      test: Literal[14,18] value=true raw="true"
      body: BreakStatement[20,31]
        label: Identifier[26,31] name="start"
```

## prints {"mode":"beautify"}: code

```
start: while (true) break start;
```

## prints {"mode":"minify"}: code

```
start:while(true)break start;
```

## prints {"mode":"copy"}: code

```
start: while (true) break start

```
