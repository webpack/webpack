## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,4] colon[4,5] ident[5,6] right-curly-bracket[6,7] comment[7,15|9,13|7,9]/* end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,7] block[2,7]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,6] name="b" name[3,4] value[5,6]
      value: Ident[5,6] value="c"
```

## prints {"mode":"beautify"}: code

```
.a {
  b: c;
} /*note*/

```

## prints {"mode":"minify"}: code

```
.a{b:c}
```

## prints {"mode":"minify","transforms":{"comments":"all"}}: code

```
.a{b:c}/*note*/
```

## prints {"mode":"minify","transforms":{"mergeLonghands":false}}: code

```
.a{b:c}
```

## prints {"mode":"minify","transforms":{"mergeRules":false}}: code

```
.a{b:c}
```

## prints {"mode":"minify","transforms":{"normalizeQuotes":false}}: code

```
.a{b:c}
```

## prints {"mode":"minify","transforms":{"reduceFunctions":false}}: code

```
.a{b:c}
```

## prints {"mode":"minify","transforms":{"removeDeadRules":false}}: code

```
.a{b:c}
```

## prints {"mode":"minify","transforms":{"shortenColors":false}}: code

```
.a{b:c}
```

## prints {"mode":"minify","transforms":{"shortenMediaQueries":false}}: code

```
.a{b:c}
```

## prints {"mode":"minify","transforms":{"shortenNumbers":false}}: code

```
.a{b:c}
```

## prints {"mode":"minify","transforms":{"shortenSelectors":false}}: code

```
.a{b:c}
```

## prints {"mode":"minify","transforms":{"shortenValues":false}}: code

```
.a{b:c}
```

## prints {"mode":"copy"}: code

```
.a{b:c}/*note*/
```
