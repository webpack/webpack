## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,16] colon[16,17] ident[17,18] right-curly-bracket[18,19] ident[19,20] left-curly-bracket[20,21] delim[21,22] ident[22,23] comment[23,30|25,28|23,25]/* right-curly-bracket[30,31] ident[31,32] left-curly-bracket[32,33] delim[33,34] ident[34,35] comment[35,42|37,40|35,37]/* right-curly-bracket[42,43] ident[43,44] left-curly-bracket[44,45] ident[45,46] colon[46,47] ident[47,48] right-curly-bracket[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: AtRule[0,50] name="media" name[1,6] block[12,50]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules[0]: QualifiedRule[13,19] block[14,19]
      prelude: Ident[13,14] value="a"
      declarations: Declaration[15,18] name="b" name[15,16] value[17,18]
        value: Ident[17,18] value="c"
    rules[1]: QualifiedRule[19,31] block[20,31]
      prelude: Ident[19,20] value="a"
    rules[2]: QualifiedRule[31,43] block[32,43]
      prelude: Ident[31,32] value="a"
    rules[3]: QualifiedRule[43,49] block[44,49]
      prelude: Ident[43,44] value="a"
      declarations: Declaration[45,48] name="b" name[45,46] value[47,48]
        value: Ident[47,48] value="c"
```

## parses: errors

```
warning[30,31]:unexpected-right-curly-bracket warning[42,43]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
@media print {
  a {
    b: c;
  }
  a {
    !x/* c */;
  }
  a {
    !x/* c */;
  }
  a {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{a{!x/* c */}a{b:c}}
```

## prints {"environment":{"browsers":["safari 17"]},"mode":"minify"}: code

```
@media print{a{!x/* c */}a{b:c}}
```

## prints {"mode":"copy"}: code

```
@media print{a{b:c}a{!x/* c */}a{!x/* c */}a{b:c}}
```
