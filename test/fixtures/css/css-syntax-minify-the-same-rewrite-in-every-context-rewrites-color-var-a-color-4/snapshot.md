## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] left-curly-bracket[24,25] delim[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,33] colon[33,34] function[34,38|34,37] ident[38,41] right-parenthesis[41,42] semicolon[42,43] ident[43,48] colon[48,49] function[49,53|49,52] ident[53,56] right-parenthesis[56,57] right-curly-bracket[57,58] right-curly-bracket[58,59] end=59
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
      declarations[0]: Declaration[28,42] name="color" name[28,33] value[34,42]
        value: Function[34,42] name="var" name[34,37]
          value: Ident[38,41] value="--a"
      declarations[1]: Declaration[43,57] name="color" name[43,48] value[49,57]
        value: Function[49,57] name="var" name[49,52]
          value: Ident[53,56] value="--b"
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) {
  .a {
    color: var(--a);
    color: var(--b);
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid){.a{color:var(--a);color:var(--b)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@supports(display:grid){.a{color:var(--b)}}
```

## prints {"mode":"copy"}: code

```
@supports (display:grid){.a{color:var(--a);color:var(--b)}}
```
