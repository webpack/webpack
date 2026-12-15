## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] left-curly-bracket[24,25] delim[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,35] colon[35,36] dimension[36,39|36,37|37,39]integer semicolon[39,40] ident[40,47] colon[47,48] function[48,52|48,51] ident[52,71] right-parenthesis[71,72] right-curly-bracket[72,73] right-curly-bracket[73,74] end=74
```

## parses: tree

```
Stylesheet[0,74]
  rules: AtRule[0,74] name="supports" name[1,9] block[24,74]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,24] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Ident[19,23] value="grid"
    rules: QualifiedRule[25,73] block[27,73]
      prelude[0]: Delim[25,26] value="."
      prelude[1]: Ident[26,27] value="a"
      declarations[0]: Declaration[28,39] name="padding" name[28,35] value[36,39]
        value: Dimension[36,39] name="px" value=1 integer name[37,39] value[36,37]
      declarations[1]: Declaration[40,72] name="padding" name[40,47] value[48,72]
        value: Function[48,72] name="env" name[48,51]
          value: Ident[52,71] value="safe-area-inset-top"
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) {
  .a {
    padding: 1px;
    padding: env(safe-area-inset-top);
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid){.a{padding:1px;padding:env(safe-area-inset-top)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@supports(display:grid){.a{padding:env(safe-area-inset-top)}}
```

## prints {"mode":"copy"}: code

```
@supports (display:grid){.a{padding:1px;padding:env(safe-area-inset-top)}}
```
