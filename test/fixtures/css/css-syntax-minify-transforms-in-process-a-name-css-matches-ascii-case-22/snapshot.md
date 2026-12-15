## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,16] colon[16,17] ident[17,18] right-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: AtRule[0,20] name="MEDIA" name[1,6] block[12,20]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules: QualifiedRule[13,19] block[14,19]
      prelude: Ident[13,14] value="a"
      declarations: Declaration[15,18] name="b" name[15,16] value[17,18]
        value: Ident[17,18] value="c"
```

## prints {"mode":"beautify"}: code

```
@media print {
  a {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{a{b:c}}
```

## prints {"mode":"copy"}: code

```
@MEDIA print{a{b:c}}
```
