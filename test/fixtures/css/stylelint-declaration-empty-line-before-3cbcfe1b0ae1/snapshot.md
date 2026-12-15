## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,4] at-keyword[4,12|5,12] whitespace[12,13] delim[13,14] ident[14,19] semicolon[19,20] whitespace[20,24] ident[24,27] colon[27,28] whitespace[28,29] dimension[29,33|29,31|31,33]integer semicolon[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
length 428, sha256 5c950d32fa74ef9f
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    rules: AtRule[4,19] name="extends" name[5,12]
      prelude[0]: Whitespace[12,13] value=" "
      prelud
…

      prelude[2]: Ident[14,19] value="class"
    declarations: Declaration[24,33] name="top" name[24,27] value[29,33]
      value: Dimension[29,33] name="px" value=15 integer name[31,33] value[29,31]
```

## prints {"mode":"beautify"}: code

```
a {
  @extends .class;

  top: 15px;
}

```

## prints {"mode":"minify"}: code

```
a{@extends .class;top:15px}
```

## prints {"mode":"copy"}: code

```
"a{\n @extends .class;\n\r\n top: 15px;}"
```
