## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,16] ident[16,22] colon[22,23] whitespace[23,24] dimension[24,28|24,26|26,28]integer semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[14,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,13] value="before10px"
    prelude[4]: Whitespace[13,14] value=" "
    declarations: Declaration[16,28] name="margin" name[16,22] value[24,28]
      value: Dimension[24,28] name="em" value=10 integer name[26,28] value[24,26]
```

## prints {"mode":"beautify"}: code

```
a::before10px {
  margin: 10em;
}

```

## prints {"mode":"minify"}: code

```
a::before10px{margin:10em}
```

## prints {"mode":"copy"}: code

```
a::before10px { margin: 10em; }
```
