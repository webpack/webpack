## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] at-keyword[4,9|5,9] colon[9,10] whitespace[10,11] number[11,12]integer semicolon[12,13] whitespace[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[2,15]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[4,12] name="less" name[5,9]
      prelude[0]: Colon[9,10] value=":"
      prelude[1]: Whitespace[10,11] value=" "
      prelude[2]: Number[11,12] value=0 integer value[11,12]
```

## prints {"mode":"beautify"}: code

```
a {
  @less : 0;
}

```

## prints {"mode":"minify"}: code

```
a{@less: 0}
```

## prints {"mode":"copy"}: code

```
a { @less: 0; }
```
