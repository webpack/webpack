## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,4] colon[4,5] number[5,6]integer right-curly-bracket[6,7] delim[7,8] ident[8,9] left-curly-bracket[9,10] ident[10,11] colon[11,12] number[12,13]integer right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules[0]: QualifiedRule[0,7] block[2,7]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,6] name="x" name[3,4] value[5,6]
      value: Number[5,6] value=1 integer value[5,6]
  rules[1]: QualifiedRule[7,14] block[9,14]
    prelude[0]: Delim[7,8] value="."
    prelude[1]: Ident[8,9] value="b"
    declarations: Declaration[10,13] name="x" name[10,11] value[12,13]
      value: Number[12,13] value=1 integer value[12,13]
```

## prints {"mode":"beautify"}: code

```
.a {
  x: 1;
}
.b {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
.a,.b{x:1}
```

## prints {"mode":"minify","transforms":{"mergeRules":false}}: code

```
.a{x:1}.b{x:1}
```

## prints {"mode":"minify","transforms":{"comments":"all"}}: code

```
.a,.b{x:1}
```

## prints {"mode":"minify","transforms":{"mergeLonghands":false}}: code

```
.a,.b{x:1}
```

## prints {"mode":"minify","transforms":{"normalizeQuotes":false}}: code

```
.a,.b{x:1}
```

## prints {"mode":"minify","transforms":{"reduceFunctions":false}}: code

```
.a,.b{x:1}
```

## prints {"mode":"minify","transforms":{"removeDeadRules":false}}: code

```
.a,.b{x:1}
```

## prints {"mode":"minify","transforms":{"shortenColors":false}}: code

```
.a,.b{x:1}
```

## prints {"mode":"minify","transforms":{"shortenMediaQueries":false}}: code

```
.a,.b{x:1}
```

## prints {"mode":"minify","transforms":{"shortenNumbers":false}}: code

```
.a,.b{x:1}
```

## prints {"mode":"minify","transforms":{"shortenSelectors":false}}: code

```
.a,.b{x:1}
```

## prints {"mode":"minify","transforms":{"shortenValues":false}}: code

```
.a,.b{x:1}
```

## prints {"mode":"copy"}: code

```
.a{x:1}.b{x:1}
```
