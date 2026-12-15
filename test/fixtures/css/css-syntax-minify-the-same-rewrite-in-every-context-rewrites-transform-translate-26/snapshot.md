## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] left-curly-bracket[24,25] delim[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,37] colon[37,38] function[38,48|38,47] dimension[48,52|48,49|49,52]integer right-parenthesis[52,53] right-curly-bracket[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: AtRule[0,55] name="supports" name[1,9] block[24,55]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,24] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Ident[19,23] value="grid"
    rules: QualifiedRule[25,54] block[27,54]
      prelude[0]: Delim[25,26] value="."
      prelude[1]: Ident[26,27] value="a"
      declarations: Declaration[28,53] name="transform" name[28,37] value[38,53]
        value: Function[38,53] name="translate" name[38,47]
          value: Dimension[48,52] name="rem" value=1 integer name[49,52] value[48,49]
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) {
  .a {
    transform: translate(1rem);
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid){.a{transform:translate(1rem)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@supports(display:grid){.a{transform:translate(1rem)}}
```

## prints {"mode":"copy"}: code

```
@supports (display:grid){.a{transform:translate(1rem)}}
```
