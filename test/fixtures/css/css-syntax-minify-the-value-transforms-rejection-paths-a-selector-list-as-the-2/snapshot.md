## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] ident[13,14] comma[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,20] colon[20,21] number[21,22]integer right-curly-bracket[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: AtRule[0,24] name="media" name[1,6] block[12,24]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules: QualifiedRule[13,23] block[16,23]
      prelude[0]: Ident[13,14] value="z"
      prelude[1]: Comma[14,15] value=","
      prelude[2]: Ident[15,16] value="a"
      declarations: Declaration[17,22] name="top" name[17,20] value[21,22]
        value: Number[21,22] value=0 integer value[21,22]
```

## prints {"mode":"beautify"}: code

```
@media print {
  z,
  a {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{a,z{top:0}}
```

## prints {"mode":"copy"}: code

```
@media print{z,a{top:0}}
```
