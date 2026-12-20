## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,9] colon[9,10] dimension[10,13|10,11|11,13]integer semicolon[13,14] ident[14,24] colon[24,25] dimension[25,28|25,26|26,28]integer right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,13] name="margin" name[3,9] value[10,13]
      value: Dimension[10,13] name="px" value=1 integer name[11,13] value[10,11]
    declarations[1]: Declaration[14,28] name="margin-top" name[14,24] value[25,28]
      value: Dimension[25,28] name="px" value=2 integer name[26,28] value[25,26]
```

## prints {"mode":"beautify"}: code

```
.a {
  margin: 1px;
  margin-top: 2px;
}

```

## prints {"mode":"minify"}: code

```
.a{margin:2px 1px 1px}
```

## prints {"mode":"minify","transforms":{"mergeLonghands":false}}: code

```
.a{margin:1px;margin-top:2px}
```

## prints {"mode":"minify","transforms":{"comments":"all"}}: code

```
.a{margin:2px 1px 1px}
```

## prints {"mode":"minify","transforms":{"mergeRules":false}}: code

```
.a{margin:2px 1px 1px}
```

## prints {"mode":"minify","transforms":{"normalizeQuotes":false}}: code

```
.a{margin:2px 1px 1px}
```

## prints {"mode":"minify","transforms":{"reduceFunctions":false}}: code

```
.a{margin:2px 1px 1px}
```

## prints {"mode":"minify","transforms":{"removeDeadRules":false}}: code

```
.a{margin:2px 1px 1px}
```

## prints {"mode":"minify","transforms":{"shortenColors":false}}: code

```
.a{margin:2px 1px 1px}
```

## prints {"mode":"minify","transforms":{"shortenMediaQueries":false}}: code

```
.a{margin:2px 1px 1px}
```

## prints {"mode":"minify","transforms":{"shortenNumbers":false}}: code

```
.a{margin:2px 1px 1px}
```

## prints {"mode":"minify","transforms":{"shortenSelectors":false}}: code

```
.a{margin:2px 1px 1px}
```

## prints {"mode":"minify","transforms":{"shortenValues":false}}: code

```
.a{margin:2px 1px 1px}
```

## prints {"mode":"copy"}: code

```
.a{margin:1px;margin-top:2px}
```
