## tokenizes: tokens

```
whitespace[0,7] comment[7,30|9,28|7,9]/* whitespace[30,37] ident[37,38] whitespace[38,39] left-curly-bracket[39,40] right-curly-bracket[40,41] whitespace[41,48] comment[48,70|50,68|48,50]/* whitespace[70,77] comment[77,100|79,98|77,79]/* whitespace[100,107] ident[107,108] whitespace[108,109] left-curly-bracket[109,110] right-curly-bracket[110,111] whitespace[111,116] end=116
```

## parses: tree

```
Stylesheet[0,116]
  rules[0]: QualifiedRule[37,41] block[39,41]
    prelude[0]: Ident[37,38] value="a"
    prelude[1]: Whitespace[38,39] value=" "
  rules[1]: QualifiedRule[107,111] block[109,111]
    prelude[0]: Ident[107,108] value="a"
    prelude[1]: Whitespace[108,109] value=" "
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable */
a {
}
/* stylelint-enable */
/* stylelint-disable */
a {
}

```

## prints {"mode":"copy"}: code

```

      /* stylelint-disable */
      a {}
      /* stylelint-enable */
      /* stylelint-disable */
      a {}
    
```
