## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,19] colon[19,20] number[20,21]integer right-curly-bracket[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: AtRule[0,23] name="media" name[1,6] block[12,23]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules: QualifiedRule[13,22] block[14,22]
      prelude: Ident[13,14] value="a"
      declarations: Declaration[15,21] name="from" name[15,19] value[20,21]
        value: Number[20,21] value=1 integer value[20,21]
```

## prints {"mode":"beautify"}: code

```
@media print {
  a {
    from: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{a{from:1}}
```

## prints {"mode":"copy"}: code

```
@media print{a{from:1}}
```
