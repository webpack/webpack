## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] dimension[18,24|18,22|22,24]integer right-parenthesis[24,25] whitespace[25,26] ident[26,29] whitespace[29,30] left-parenthesis[30,31] ident[31,40] colon[40,41] dimension[41,47|41,45|45,47]integer right-parenthesis[47,48] left-curly-bracket[48,49] ident[49,50] left-curly-bracket[50,51] ident[51,56] colon[56,57] ident[57,60] right-curly-bracket[60,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules: AtRule[0,62] name="media" name[1,6] block[48,62]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,25] value="("
      value[0]: Ident[8,17] value="min-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Dimension[18,24] name="px" value=1200 integer name[22,24] value[18,22]
    prelude[2]: Whitespace[25,26] value=" "
    prelude[3]: Ident[26,29] value="and"
    prelude[4]: Whitespace[29,30] value=" "
    prelude[5]: SimpleBlock[30,48] value="("
      value[0]: Ident[31,40] value="min-width"
      value[1]: Colon[40,41] value=":"
      value[2]: Dimension[41,47] name="px" value=1300 integer name[45,47] value[41,45]
    rules: QualifiedRule[49,61] block[50,61]
      prelude: Ident[49,50] value="a"
      declarations: Declaration[51,60] name="color" name[51,56] value[57,60]
        value: Ident[57,60] value="red"
```

## prints {"mode":"beautify"}: code

```
@media (min-width: 1200px) and (min-width: 1300px) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=1200px) and (width>=1300px){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media (min-width:1200px) and (min-width:1300px){a{color:red}}
```
