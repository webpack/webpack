## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,10] left-curly-bracket[10,11] ident[11,14] colon[14,15] number[15,16]integer right-curly-bracket[16,17] right-curly-bracket[17,18] comment[18,29|20,27|18,20]/* at-keyword[29,35|30,35] whitespace[35,36] ident[36,37] left-curly-bracket[37,38] ident[38,39] left-curly-bracket[39,40] ident[40,43] colon[43,44] number[44,45]integer right-curly-bracket[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules[0]: AtRule[0,18] name="layer" name[1,6] block[8,18]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
    rules: QualifiedRule[9,17] block[10,17]
      prelude: Ident[9,10] value="i"
      declarations: Declaration[11,16] name="top" name[11,14] value[15,16]
        value: Number[15,16] value=0 integer value[15,16]
  rules[1]: AtRule[29,47] name="layer" name[30,35] block[37,47]
    prelude[0]: Whitespace[35,36] value=" "
    prelude[1]: Ident[36,37] value="a"
    rules: QualifiedRule[38,46] block[39,46]
      prelude: Ident[38,39] value="j"
      declarations: Declaration[40,45] name="top" name[40,43] value[44,45]
        value: Number[44,45] value=0 integer value[44,45]
```

## prints {"mode":"beautify"}: code

```
@layer a {
  i {
    top: 0;
  }
} /*! keep */
@layer a {
  j {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer a{i{top:0}}/*! keep */@layer a{j{top:0}}
```

## prints {"mode":"copy"}: code

```
@layer a{i{top:0}}/*! keep */@layer a{j{top:0}}
```
