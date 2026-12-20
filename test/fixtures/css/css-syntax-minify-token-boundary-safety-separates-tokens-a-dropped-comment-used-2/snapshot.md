## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] comment[13,17|15,15|13,15]/* ident[17,20] comment[20,24|22,22|20,22]/* left-parenthesis[24,25] ident[25,34] colon[34,35] dimension[35,38|35,36|36,38]integer right-parenthesis[38,39] left-curly-bracket[39,40] ident[40,41] left-curly-bracket[41,42] ident[42,43] colon[43,44] number[44,45]integer right-curly-bracket[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: AtRule[0,47] name="media" name[1,6] block[39,47]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Ident[17,20] value="and"
    prelude[3]: SimpleBlock[24,39] value="("
      value[0]: Ident[25,34] value="min-width"
      value[1]: Colon[34,35] value=":"
      value[2]: Dimension[35,38] name="px" value=1 integer name[36,38] value[35,36]
    rules: QualifiedRule[40,46] block[41,46]
      prelude: Ident[40,41] value="a"
      declarations: Declaration[42,45] name="c" name[42,43] value[44,45]
        value: Number[44,45] value=1 integer value[44,45]
```

## prints {"mode":"beautify"}: code

```
@media screen/**/and/**/(min-width: 1px) {
  a {
    c: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen and/**/(width>=1px){a{c:1}}
```

## prints {"mode":"copy"}: code

```
@media screen/**/and/**/(min-width:1px){a{c:1}}
```
