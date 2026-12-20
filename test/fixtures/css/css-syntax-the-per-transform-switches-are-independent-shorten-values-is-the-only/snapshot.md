## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,9] colon[9,10] dimension[10,13|10,11|11,13]integer whitespace[13,14] dimension[14,17|14,15|15,17]integer right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[2,18]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,17] name="margin" name[3,9] value[10,17]
      value[0]: Dimension[10,13] name="px" value=1 integer name[11,13] value[10,11]
      value[1]: Whitespace[13,14] value=" "
      value[2]: Dimension[14,17] name="px" value=1 integer name[15,17] value[14,15]
```

## prints {"mode":"beautify"}: code

```
.a {
  margin: 1px 1px;
}

```

## prints {"mode":"minify"}: code

```
.a{margin:1px}
```

## prints {"mode":"minify","transforms":{"shortenValues":false}}: code

```
.a{margin:1px 1px}
```

## prints {"mode":"minify","transforms":{"comments":"all"}}: code

```
.a{margin:1px}
```

## prints {"mode":"minify","transforms":{"mergeLonghands":false}}: code

```
.a{margin:1px}
```

## prints {"mode":"minify","transforms":{"mergeRules":false}}: code

```
.a{margin:1px}
```

## prints {"mode":"minify","transforms":{"normalizeQuotes":false}}: code

```
.a{margin:1px}
```

## prints {"mode":"minify","transforms":{"reduceFunctions":false}}: code

```
.a{margin:1px}
```

## prints {"mode":"minify","transforms":{"removeDeadRules":false}}: code

```
.a{margin:1px}
```

## prints {"mode":"minify","transforms":{"shortenColors":false}}: code

```
.a{margin:1px}
```

## prints {"mode":"minify","transforms":{"shortenMediaQueries":false}}: code

```
.a{margin:1px}
```

## prints {"mode":"minify","transforms":{"shortenNumbers":false}}: code

```
.a{margin:1px}
```

## prints {"mode":"minify","transforms":{"shortenSelectors":false}}: code

```
.a{margin:1px}
```

## prints {"mode":"copy"}: code

```
.a{margin:1px 1px}
```
