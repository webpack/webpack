## tokenizes: tokens

```
string[0,30|1,29]="\\u{20BB7}\\u{91CE}\\u{5BB6}" end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ExpressionStatement[0,30] directive="\\\\u{20BB7}\\\\u{91CE}\\\\u{5BB6}"
    expression: Literal[0,30] value="\\u{20BB7}\\u{91CE}\\u{5BB6}" raw="\"\\\\u{20BB7}\\\\u{91CE}\\\\u{5BB6}\""
```

## prints {"mode":"beautify"}: code

```
"\\u{20BB7}\\u{91CE}\\u{5BB6}";
```

## prints {"mode":"copy"}: code

```
"\\u{20BB7}\\u{91CE}\\u{5BB6}"

```
