## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,5] at-keyword[5,13|6,13] whitespace[13,14] delim[14,15] ident[15,20] semicolon[20,21] whitespace[21,26] ident[26,29] colon[29,30] whitespace[30,31] dimension[31,35|31,33|33,35]integer semicolon[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
length 428, sha256 d5706e14c1d92a68
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[1,37]
    prelude: Ident[0,1] value="a"
    rules: AtRule[5,20] name="extends" name[6,13]
      prelude[0]: Whitespace[13,14] value=" "
      prelud
…

      prelude[2]: Ident[15,20] value="class"
    declarations: Declaration[26,35] name="top" name[26,29] value[31,35]
      value: Dimension[31,35] name="px" value=15 integer name[33,35] value[31,33]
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
"a{\r\n @extends .class;\r\n\r\n top: 15px;}"
```
