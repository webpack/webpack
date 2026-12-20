## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] delim[8,9] ident[9,13] right-parenthesis[13,14] left-curly-bracket[14,15] delim[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,25] colon[25,26] dimension[26,29|26,27|27,29]integer semicolon[29,30] ident[30,37] colon[37,38] function[38,42|38,41] ident[42,61] right-parenthesis[61,62] right-curly-bracket[62,63] right-curly-bracket[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules: AtRule[0,64] name="scope" name[1,6] block[14,64]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value[0]: Delim[8,9] value="."
      value[1]: Ident[9,13] value="card"
    rules: QualifiedRule[15,63] block[17,63]
      prelude[0]: Delim[15,16] value="."
      prelude[1]: Ident[16,17] value="a"
      declarations[0]: Declaration[18,29] name="padding" name[18,25] value[26,29]
        value: Dimension[26,29] name="px" value=1 integer name[27,29] value[26,27]
      declarations[1]: Declaration[30,62] name="padding" name[30,37] value[38,62]
        value: Function[38,62] name="env" name[38,41]
          value: Ident[42,61] value="safe-area-inset-top"
```

## prints {"mode":"beautify"}: code

```
@scope (.card) {
  .a {
    padding: 1px;
    padding: env(safe-area-inset-top);
  }
}

```

## prints {"mode":"minify"}: code

```
@scope(.card){.a{padding:1px;padding:env(safe-area-inset-top)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@scope(.card){.a{padding:env(safe-area-inset-top)}}
```

## prints {"mode":"copy"}: code

```
@scope (.card){.a{padding:1px;padding:env(safe-area-inset-top)}}
```
