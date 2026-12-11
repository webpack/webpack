## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] dimension[9,15|9,13|13,15]number right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[2,16]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,15] name="width" name[3,8] value[9,15]
      value: Dimension[9,15] name="px" value=0.5 name[13,15] value[9,13]
```

## prints {"mode":"beautify"}: code

```
.a {
  width: 0.50px;
}
```

## prints {"mode":"minify"}: code

```
.a{width:.5px}
```

## prints {"mode":"minify","transforms":{"shortenNumbers":false}}: code

```
.a{width:0.50px}
```

## prints {"mode":"minify","transforms":{"comments":"all"}}: code

```
.a{width:.5px}
```

## prints {"mode":"minify","transforms":{"mergeLonghands":false}}: code

```
.a{width:.5px}
```

## prints {"mode":"minify","transforms":{"mergeRules":false}}: code

```
.a{width:.5px}
```

## prints {"mode":"minify","transforms":{"normalizeQuotes":false}}: code

```
.a{width:.5px}
```

## prints {"mode":"minify","transforms":{"reduceFunctions":false}}: code

```
.a{width:.5px}
```

## prints {"mode":"minify","transforms":{"removeDeadRules":false}}: code

```
.a{width:.5px}
```

## prints {"mode":"minify","transforms":{"shortenColors":false}}: code

```
.a{width:.5px}
```

## prints {"mode":"minify","transforms":{"shortenMediaQueries":false}}: code

```
.a{width:.5px}
```

## prints {"mode":"minify","transforms":{"shortenSelectors":false}}: code

```
.a{width:.5px}
```

## prints {"mode":"minify","transforms":{"shortenValues":false}}: code

```
.a{width:.5px}
```

## prints {"mode":"copy"}: code

```
.a{width:0.50px}
```
