## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] left-curly-bracket[24,25] delim[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,37] colon[37,38] function[38,48|38,47] dimension[48,51|48,49|49,51]integer comma[51,52] dimension[52,56|52,54|54,56]integer right-parenthesis[56,57] right-curly-bracket[57,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: AtRule[0,59] name="supports" name[1,9] block[24,59]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,24] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Ident[19,23] value="grid"
    rules: QualifiedRule[25,58] block[27,58]
      prelude[0]: Delim[25,26] value="."
      prelude[1]: Ident[26,27] value="a"
      declarations: Declaration[28,57] name="transform" name[28,37] value[38,57]
        value: Function[38,57] name="translate" name[38,47]
          value[0]: Dimension[48,51] name="px" value=1 integer name[49,51] value[48,49]
          value[1]: Comma[51,52] value=","
          value[2]: Dimension[52,56] name="vw" value=-2 integer name[54,56] value[52,54]
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) {
  .a {
    transform: translate(1px, -2vw);
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid){.a{transform:translate(1px,-2vw)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@supports(display:grid){.a{transform:translate(1px,-2vw)}}
```

## prints {"mode":"copy"}: code

```
@supports (display:grid){.a{transform:translate(1px,-2vw)}}
```
