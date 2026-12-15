## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,5] at-keyword[5,13|6,13] whitespace[13,14] delim[14,15] ident[15,20] semicolon[20,21] whitespace[21,24] ident[24,27] colon[27,28] whitespace[28,29] dimension[29,33|29,31|31,33]integer semicolon[33,34] whitespace[34,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
length 428, sha256 79ff324aa07f3d12
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[1,37]
    prelude: Ident[0,1] value="a"
    rules: AtRule[5,20] name="extends" name[6,13]
      prelude[0]: Whitespace[13,14] value=" "
      prelud
…

      prelude[2]: Ident[15,20] value="class"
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
"a{\r\n @extends .class;\r\n top: 15px;\r\n}"
```
