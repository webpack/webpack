## tokenizes: tokens

```
string[0,27|1,26]="𠮷野家" end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExpressionStatement[0,27] directive="\\u{20BB7}\\u{91CE}\\u{5BB6}"
    expression: Literal[0,27] value="𠮷野家" raw="\"\\u{20BB7}\\u{91CE}\\u{5BB6}\""
```

## prints {"mode":"beautify"}: code

```
"\u{20BB7}\u{91CE}\u{5BB6}";
```

## prints {"mode":"copy"}: code

```
"\u{20BB7}\u{91CE}\u{5BB6}"
```
