## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] comment[10,17|12,15|10,12]/* whitespace[17,18] left-parenthesis[18,19] ident[19,26] colon[26,27] ident[27,31] right-parenthesis[31,32] whitespace[32,33] comment[33,40|35,38|33,35]/* left-curly-bracket[40,41] ident[41,42] left-curly-bracket[42,43] ident[43,48] colon[48,49] ident[49,52] right-curly-bracket[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: AtRule[0,54] name="supports" name[1,9] block[40,54]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Whitespace[17,18] value=" "
    prelude[2]: SimpleBlock[18,32] value="("
      value[0]: Ident[19,26] value="display"
      value[1]: Colon[26,27] value=":"
      value[2]: Ident[27,31] value="grid"
    prelude[3]: Whitespace[32,33] value=" "
    rules: QualifiedRule[41,53] block[42,53]
      prelude: Ident[41,42] value="a"
      declarations: Declaration[43,52] name="color" name[43,48] value[49,52]
        value: Ident[49,52] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports /* c */ (display: grid) /* d */ {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports /* c */ (display:grid) /* d */{a{color:red}}
```
