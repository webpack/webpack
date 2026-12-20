## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] delim[13,14] delim[14,15] dimension[15,20|15,18|18,20]integer right-parenthesis[20,21] left-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,32] colon[32,33] dimension[33,36|33,34|34,36]integer semicolon[36,37] ident[37,44] colon[44,45] function[45,49|45,48] ident[49,68] right-parenthesis[68,69] right-curly-bracket[69,70] right-curly-bracket[70,71] end=71
```

## parses: tree

```
Stylesheet[0,71]
  rules: AtRule[0,71] name="media" name[1,6] block[21,71]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,21] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Delim[13,14] value=">"
      value[2]: Delim[14,15] value="="
      value[3]: Dimension[15,20] name="px" value=600 integer name[18,20] value[15,18]
    rules: QualifiedRule[22,70] block[24,70]
      prelude[0]: Delim[22,23] value="."
      prelude[1]: Ident[23,24] value="a"
      declarations[0]: Declaration[25,36] name="padding" name[25,32] value[33,36]
        value: Dimension[33,36] name="px" value=1 integer name[34,36] value[33,34]
      declarations[1]: Declaration[37,69] name="padding" name[37,44] value[45,69]
        value: Function[45,69] name="env" name[45,48]
          value: Ident[49,68] value="safe-area-inset-top"
```

## prints {"mode":"beautify"}: code

```
@media (width>=600px) {
  .a {
    padding: 1px;
    padding: env(safe-area-inset-top);
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=600px){.a{padding:1px;padding:env(safe-area-inset-top)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@media (width>=600px){.a{padding:env(safe-area-inset-top)}}
```

## prints {"mode":"copy"}: code

```
@media (width>=600px){.a{padding:1px;padding:env(safe-area-inset-top)}}
```
