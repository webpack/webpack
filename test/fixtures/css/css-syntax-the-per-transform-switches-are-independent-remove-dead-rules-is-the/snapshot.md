## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] delim[4,5] ident[5,6] left-curly-bracket[6,7] ident[7,8] colon[8,9] number[9,10]integer right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules[0]: QualifiedRule[0,4] block[2,4]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
  rules[1]: QualifiedRule[4,11] block[6,11]
    prelude[0]: Delim[4,5] value="."
    prelude[1]: Ident[5,6] value="b"
    declarations: Declaration[7,10] name="y" name[7,8] value[9,10]
      value: Number[9,10] value=1 integer value[9,10]
```

## prints {"mode":"beautify"}: code

```
.a {
}
.b {
  y: 1;
}

```

## prints {"mode":"minify"}: code

```
.b{y:1}
```

## prints {"mode":"minify","transforms":{"removeDeadRules":false}}: code

```
.a{}.b{y:1}
```

## prints {"mode":"minify","transforms":{"comments":"all"}}: code

```
.b{y:1}
```

## prints {"mode":"minify","transforms":{"mergeLonghands":false}}: code

```
.b{y:1}
```

## prints {"mode":"minify","transforms":{"mergeRules":false}}: code

```
.b{y:1}
```

## prints {"mode":"minify","transforms":{"normalizeQuotes":false}}: code

```
.b{y:1}
```

## prints {"mode":"minify","transforms":{"reduceFunctions":false}}: code

```
.b{y:1}
```

## prints {"mode":"minify","transforms":{"shortenColors":false}}: code

```
.b{y:1}
```

## prints {"mode":"minify","transforms":{"shortenMediaQueries":false}}: code

```
.b{y:1}
```

## prints {"mode":"minify","transforms":{"shortenNumbers":false}}: code

```
.b{y:1}
```

## prints {"mode":"minify","transforms":{"shortenSelectors":false}}: code

```
.b{y:1}
```

## prints {"mode":"minify","transforms":{"shortenValues":false}}: code

```
.b{y:1}
```

## prints {"mode":"copy"}: code

```
.a{}.b{y:1}
```
