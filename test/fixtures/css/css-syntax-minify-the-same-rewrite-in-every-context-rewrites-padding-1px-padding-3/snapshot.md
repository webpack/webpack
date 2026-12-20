## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] delim[13,14] delim[14,15] dimension[15,20|15,18|18,20]integer right-parenthesis[20,21] left-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,32] colon[32,33] function[33,37|33,36] ident[37,56] right-parenthesis[56,57] right-curly-bracket[57,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: AtRule[0,59] name="media" name[1,6] block[21,59]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,21] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Delim[13,14] value=">"
      value[2]: Delim[14,15] value="="
      value[3]: Dimension[15,20] name="px" value=600 integer name[18,20] value[15,18]
    rules: QualifiedRule[22,58] block[24,58]
      prelude[0]: Delim[22,23] value="."
      prelude[1]: Ident[23,24] value="a"
      declarations: Declaration[25,57] name="padding" name[25,32] value[33,57]
        value: Function[33,57] name="env" name[33,36]
          value: Ident[37,56] value="safe-area-inset-top"
```

## prints {"mode":"beautify"}: code

```
@media (width>=600px) {
  .a {
    padding: env(safe-area-inset-top);
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=600px){.a{padding:env(safe-area-inset-top)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@media (width>=600px){.a{padding:env(safe-area-inset-top)}}
```

## prints {"mode":"copy"}: code

```
@media (width>=600px){.a{padding:env(safe-area-inset-top)}}
```
