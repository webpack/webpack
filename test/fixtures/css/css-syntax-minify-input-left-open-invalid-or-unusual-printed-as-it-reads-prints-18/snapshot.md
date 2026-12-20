## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] comment[9,22|11,20|9,11]/* ident[22,23] left-curly-bracket[23,24] ident[24,25] colon[25,26] ident[26,27] right-curly-bracket[27,28] right-curly-bracket[28,29] at-keyword[29,33|30,33] left-curly-bracket[33,34] comment[34,47|36,45|34,36]/* ident[47,48] left-curly-bracket[48,49] ident[49,50] colon[50,51] ident[51,52] right-curly-bracket[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules[0]: AtRule[0,29] name="layer" name[1,6] block[8,29]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules: QualifiedRule[22,28] block[23,28]
      prelude: Ident[22,23] value="a"
      declarations: Declaration[24,27] name="b" name[24,25] value[26,27]
        value: Ident[26,27] value="c"
  rules[1]: AtRule[29,54] name="lax" name[30,33] block[33,54]
    rules: QualifiedRule[47,53] block[48,53]
      prelude: Ident[47,48] value="a"
      declarations: Declaration[49,52] name="b" name[49,50] value[51,52]
        value: Ident[51,52] value="c"
```

## prints {"mode":"beautify"}: code

```
@layer x {
  /*! banner */
  a {
    b: c;
  }
}
@lax {
  /*! banner */
  a {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer x{a{b:c}}/*! banner */@lax{a{b:c}}/*! banner */
```

## prints {"environment":{"browsers":["chrome 40"]},"mode":"minify"}: code

```
@layer x{a{b:c}}/*! banner */@lax{a{b:c}}/*! banner */
```

## prints {"mode":"copy"}: code

```
@layer x{/*! banner */a{b:c}}@lax{/*! banner */a{b:c}}
```
