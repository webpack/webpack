## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,9|4,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] delim[16,17] delim[17,18] dimension[18,23|18,21|21,23]integer right-parenthesis[23,24] left-curly-bracket[24,25] ident[25,32] colon[32,33] function[33,37|33,36] ident[37,56] right-parenthesis[56,57] right-curly-bracket[57,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: QualifiedRule[0,59] block[2,59]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: AtRule[3,58] name="media" name[4,9] block[24,58]
      prelude[0]: Whitespace[9,10] value=" "
      prelude[1]: SimpleBlock[10,24] value="("
        value[0]: Ident[11,16] value="width"
        value[1]: Delim[16,17] value=">"
        value[2]: Delim[17,18] value="="
        value[3]: Dimension[18,23] name="px" value=600 integer name[21,23] value[18,21]
      declarations: Declaration[25,57] name="padding" name[25,32] value[33,57]
        value: Function[33,57] name="env" name[33,36]
          value: Ident[37,56] value="safe-area-inset-top"
```

## prints {"mode":"beautify"}: code

```
.p {
  @media (width>=600px) {
    padding: env(safe-area-inset-top);
  }
}

```

## prints {"mode":"minify"}: code

```
.p{@media (width>=600px){padding:env(safe-area-inset-top)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{@media (width>=600px){padding:env(safe-area-inset-top)}}
```

## prints {"mode":"copy"}: code

```
.p{@media (width>=600px){padding:env(safe-area-inset-top)}}
```
