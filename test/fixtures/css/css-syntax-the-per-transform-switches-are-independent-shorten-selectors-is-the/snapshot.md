## tokenizes: tokens

```
delim[0,1] ident[1,2] comma[2,3] delim[3,4] ident[4,5] comma[5,6] delim[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,10] colon[10,11] number[11,12]integer right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[8,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="b"
    prelude[2]: Comma[2,3] value=","
    prelude[3]: Delim[3,4] value="."
    prelude[4]: Ident[4,5] value="a"
    prelude[5]: Comma[5,6] value=","
    prelude[6]: Delim[6,7] value="."
    prelude[7]: Ident[7,8] value="b"
    declarations: Declaration[9,12] name="c" name[9,10] value[11,12]
      value: Number[11,12] value=1 integer value[11,12]
```

## prints {"mode":"beautify"}: code

```
.b,
.a,
.b {
  c: 1;
}

```

## prints {"mode":"minify"}: code

```
.a,.b{c:1}
```

## prints {"mode":"minify","transforms":{"shortenSelectors":false}}: code

```
.b,.a,.b{c:1}
```

## prints {"mode":"minify","transforms":{"comments":"all"}}: code

```
.a,.b{c:1}
```

## prints {"mode":"minify","transforms":{"mergeLonghands":false}}: code

```
.a,.b{c:1}
```

## prints {"mode":"minify","transforms":{"mergeRules":false}}: code

```
.a,.b{c:1}
```

## prints {"mode":"minify","transforms":{"normalizeQuotes":false}}: code

```
.a,.b{c:1}
```

## prints {"mode":"minify","transforms":{"reduceFunctions":false}}: code

```
.a,.b{c:1}
```

## prints {"mode":"minify","transforms":{"removeDeadRules":false}}: code

```
.a,.b{c:1}
```

## prints {"mode":"minify","transforms":{"shortenColors":false}}: code

```
.a,.b{c:1}
```

## prints {"mode":"minify","transforms":{"shortenMediaQueries":false}}: code

```
.a,.b{c:1}
```

## prints {"mode":"minify","transforms":{"shortenNumbers":false}}: code

```
.a,.b{c:1}
```

## prints {"mode":"minify","transforms":{"shortenValues":false}}: code

```
.a,.b{c:1}
```

## prints {"mode":"copy"}: code

```
.b,.a,.b{c:1}
```
