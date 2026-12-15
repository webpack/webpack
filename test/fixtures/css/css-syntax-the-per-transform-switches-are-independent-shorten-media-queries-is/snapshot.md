## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] dimension[18,21|18,19|19,21]integer right-parenthesis[21,22] left-curly-bracket[22,23] delim[23,24] ident[24,25] left-curly-bracket[25,26] ident[26,27] colon[27,28] ident[28,29] right-curly-bracket[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: AtRule[0,31] name="media" name[1,6] block[22,31]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,22] value="("
      value[0]: Ident[8,17] value="min-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Dimension[18,21] name="px" value=1 integer name[19,21] value[18,19]
    rules: QualifiedRule[23,30] block[25,30]
      prelude[0]: Delim[23,24] value="."
      prelude[1]: Ident[24,25] value="a"
      declarations: Declaration[26,29] name="b" name[26,27] value[28,29]
        value: Ident[28,29] value="c"
```

## prints {"mode":"beautify"}: code

```
@media (min-width: 1px) {
  .a {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=1px){.a{b:c}}
```

## prints {"mode":"minify","transforms":{"shortenMediaQueries":false}}: code

```
@media (min-width:1px){.a{b:c}}
```

## prints {"mode":"minify","transforms":{"comments":"all"}}: code

```
@media (width>=1px){.a{b:c}}
```

## prints {"mode":"minify","transforms":{"mergeLonghands":false}}: code

```
@media (width>=1px){.a{b:c}}
```

## prints {"mode":"minify","transforms":{"mergeRules":false}}: code

```
@media (width>=1px){.a{b:c}}
```

## prints {"mode":"minify","transforms":{"normalizeQuotes":false}}: code

```
@media (width>=1px){.a{b:c}}
```

## prints {"mode":"minify","transforms":{"reduceFunctions":false}}: code

```
@media (width>=1px){.a{b:c}}
```

## prints {"mode":"minify","transforms":{"removeDeadRules":false}}: code

```
@media (width>=1px){.a{b:c}}
```

## prints {"mode":"minify","transforms":{"shortenColors":false}}: code

```
@media (width>=1px){.a{b:c}}
```

## prints {"mode":"minify","transforms":{"shortenNumbers":false}}: code

```
@media (width>=1px){.a{b:c}}
```

## prints {"mode":"minify","transforms":{"shortenSelectors":false}}: code

```
@media (width>=1px){.a{b:c}}
```

## prints {"mode":"minify","transforms":{"shortenValues":false}}: code

```
@media (width>=1px){.a{b:c}}
```

## prints {"mode":"copy"}: code

```
@media (min-width:1px){.a{b:c}}
```
