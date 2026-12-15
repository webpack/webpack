## tokenizes: tokens

```
whitespace[0,7] comment[7,30|9,28|7,9]/* whitespace[30,37] ident[37,38] whitespace[38,39] left-curly-bracket[39,40] right-curly-bracket[40,41] whitespace[41,48] comment[48,70|50,68|48,50]/* whitespace[70,77] ident[77,78] whitespace[78,79] left-curly-bracket[79,80] right-curly-bracket[80,81] whitespace[81,86] end=86
```

## parses: tree

```
Stylesheet[0,86]
  rules[0]: QualifiedRule[37,41] block[39,41]
    prelude[0]: Ident[37,38] value="a"
    prelude[1]: Whitespace[38,39] value=" "
  rules[1]: QualifiedRule[77,81] block[79,81]
    prelude[0]: Ident[77,78] value="a"
    prelude[1]: Whitespace[78,79] value=" "
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable */
a {
}
/* stylelint-enable */
a {
}

```

## prints {"mode":"copy"}: code

```

      /* stylelint-disable */
      a {}
      /* stylelint-enable */
      a {}
    
```
