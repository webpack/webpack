## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,10] colon[10,11] string[11,14|12,13] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[2,15]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,14] name="content" name[3,10] value[11,14]
      value: String[11,14] value="x" value[12,13]
```

## prints {"mode":"beautify"}: code

```
.a {
  content: "x";
}

```

## prints {"mode":"minify"}: code

```
.a{content:"x"}
```

## prints {"mode":"minify","transforms":{"normalizeQuotes":false}}: code

```
.a{content:'x'}
```

## prints {"mode":"minify","transforms":{"comments":"all"}}: code

```
.a{content:"x"}
```

## prints {"mode":"minify","transforms":{"mergeLonghands":false}}: code

```
.a{content:"x"}
```

## prints {"mode":"minify","transforms":{"mergeRules":false}}: code

```
.a{content:"x"}
```

## prints {"mode":"minify","transforms":{"reduceFunctions":false}}: code

```
.a{content:"x"}
```

## prints {"mode":"minify","transforms":{"removeDeadRules":false}}: code

```
.a{content:"x"}
```

## prints {"mode":"minify","transforms":{"shortenColors":false}}: code

```
.a{content:"x"}
```

## prints {"mode":"minify","transforms":{"shortenMediaQueries":false}}: code

```
.a{content:"x"}
```

## prints {"mode":"minify","transforms":{"shortenNumbers":false}}: code

```
.a{content:"x"}
```

## prints {"mode":"minify","transforms":{"shortenSelectors":false}}: code

```
.a{content:"x"}
```

## prints {"mode":"minify","transforms":{"shortenValues":false}}: code

```
.a{content:"x"}
```

## prints {"mode":"copy"}: code

```
.a{content:'x'}
```
