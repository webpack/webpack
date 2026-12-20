## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] left-curly-bracket[24,25] delim[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,35] colon[35,36] function[36,40|36,39] ident[40,59] right-parenthesis[59,60] right-curly-bracket[60,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules: AtRule[0,62] name="supports" name[1,9] block[24,62]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,24] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Ident[19,23] value="grid"
    rules: QualifiedRule[25,61] block[27,61]
      prelude[0]: Delim[25,26] value="."
      prelude[1]: Ident[26,27] value="a"
      declarations: Declaration[28,60] name="padding" name[28,35] value[36,60]
        value: Function[36,60] name="env" name[36,39]
          value: Ident[40,59] value="safe-area-inset-top"
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) {
  .a {
    padding: env(safe-area-inset-top);
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid){.a{padding:env(safe-area-inset-top)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@supports(display:grid){.a{padding:env(safe-area-inset-top)}}
```

## prints {"mode":"copy"}: code

```
@supports (display:grid){.a{padding:env(safe-area-inset-top)}}
```
