## tokenizes: tokens

```
at-keyword[0,6|1,6] left-parenthesis[6,7] ident[7,10] comment[10,14|12,12|10,12]/* ident[14,18] right-parenthesis[18,19] left-curly-bracket[19,20] ident[20,21] left-curly-bracket[21,22] ident[22,23] colon[23,24] number[24,25]integer right-curly-bracket[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: AtRule[0,27] name="scope" name[1,6] block[19,27]
    prelude: SimpleBlock[6,19] value="("
      value[0]: Ident[7,10] value="div"
      value[1]: Ident[14,18] value="span"
    rules: QualifiedRule[20,26] block[21,26]
      prelude: Ident[20,21] value="a"
      declarations: Declaration[22,25] name="c" name[22,23] value[24,25]
        value: Number[24,25] value=1 integer value[24,25]
```

## prints {"mode":"beautify"}: code

```
@scope (div/**/span) {
  a {
    c: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@scope(div/**/span){a{c:1}}
```

## prints {"mode":"copy"}: code

```
@scope(div/**/span){a{c:1}}
```
