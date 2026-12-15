## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] whitespace[15,16] left-parenthesis[16,17] ident[17,22] delim[22,23] delim[23,24] dimension[24,29|24,27|27,29]integer right-parenthesis[29,30] left-curly-bracket[30,31] delim[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,41] colon[41,42] dimension[42,45|42,43|43,45]integer semicolon[45,46] ident[46,53] colon[53,54] function[54,58|54,57] ident[58,77] right-parenthesis[77,78] right-curly-bracket[78,79] right-curly-bracket[79,80] end=80
```

## parses: tree

```
Stylesheet[0,80]
  rules: AtRule[0,80] name="container" name[1,10] block[30,80]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="card"
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: SimpleBlock[16,30] value="("
      value[0]: Ident[17,22] value="width"
      value[1]: Delim[22,23] value=">"
      value[2]: Delim[23,24] value="="
      value[3]: Dimension[24,29] name="px" value=400 integer name[27,29] value[24,27]
    rules: QualifiedRule[31,79] block[33,79]
      prelude[0]: Delim[31,32] value="."
      prelude[1]: Ident[32,33] value="a"
      declarations[0]: Declaration[34,45] name="padding" name[34,41] value[42,45]
        value: Dimension[42,45] name="px" value=1 integer name[43,45] value[42,43]
      declarations[1]: Declaration[46,78] name="padding" name[46,53] value[54,78]
        value: Function[54,78] name="env" name[54,57]
          value: Ident[58,77] value="safe-area-inset-top"
```

## prints {"mode":"beautify"}: code

```
@container card (width>=400px) {
  .a {
    padding: 1px;
    padding: env(safe-area-inset-top);
  }
}

```

## prints {"mode":"minify"}: code

```
@container card (width>=400px){.a{padding:1px;padding:env(safe-area-inset-top)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@container card (width>=400px){.a{padding:env(safe-area-inset-top)}}
```

## prints {"mode":"copy"}: code

```
@container card (width>=400px){.a{padding:1px;padding:env(safe-area-inset-top)}}
```
