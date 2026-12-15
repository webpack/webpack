## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,9|4,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] delim[16,17] delim[17,18] dimension[18,23|18,21|21,23]integer right-parenthesis[23,24] left-curly-bracket[24,25] ident[25,32] colon[32,33] dimension[33,36|33,34|34,36]integer semicolon[36,37] ident[37,44] colon[44,45] function[45,49|45,48] ident[49,68] right-parenthesis[68,69] right-curly-bracket[69,70] right-curly-bracket[70,71] end=71
```

## parses: tree

```
Stylesheet[0,71]
  rules: QualifiedRule[0,71] block[2,71]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: AtRule[3,70] name="media" name[4,9] block[24,70]
      prelude[0]: Whitespace[9,10] value=" "
      prelude[1]: SimpleBlock[10,24] value="("
        value[0]: Ident[11,16] value="width"
        value[1]: Delim[16,17] value=">"
        value[2]: Delim[17,18] value="="
        value[3]: Dimension[18,23] name="px" value=600 integer name[21,23] value[18,21]
      declarations[0]: Declaration[25,36] name="padding" name[25,32] value[33,36]
        value: Dimension[33,36] name="px" value=1 integer name[34,36] value[33,34]
      declarations[1]: Declaration[37,69] name="padding" name[37,44] value[45,69]
        value: Function[45,69] name="env" name[45,48]
          value: Ident[49,68] value="safe-area-inset-top"
```

## prints {"mode":"beautify"}: code

```
.p {
  @media (width>=600px) {
    padding: 1px;
    padding: env(safe-area-inset-top);
  }
}

```

## prints {"mode":"minify"}: code

```
.p{@media (width>=600px){padding:1px;padding:env(safe-area-inset-top)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{@media (width>=600px){padding:env(safe-area-inset-top)}}
```

## prints {"mode":"copy"}: code

```
.p{@media (width>=600px){padding:1px;padding:env(safe-area-inset-top)}}
```
