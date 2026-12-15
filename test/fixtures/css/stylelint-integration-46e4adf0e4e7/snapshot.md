## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] whitespace[4,5] comment[5,50|7,48|5,7]/* whitespace[50,51] ident[51,52] whitespace[52,53] left-curly-bracket[53,54] whitespace[54,55] ident[55,60] colon[60,61] whitespace[61,62] ident[62,65] semicolon[65,66] whitespace[66,67] right-curly-bracket[67,68] whitespace[68,69] ident[69,70] whitespace[70,71] left-curly-bracket[71,72] whitespace[72,73] ident[73,78] colon[78,79] whitespace[79,80] ident[80,83] semicolon[83,84] whitespace[84,85] right-curly-bracket[85,86] end=86
```

## parses: tree

```
Stylesheet[0,86]
  rules[0]: QualifiedRule[0,4] block[2,4]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
  rules[1]: QualifiedRule[51,68] block[53,68]
    prelude[0]: Ident[51,52] value="b"
    prelude[1]: Whitespace[52,53] value=" "
    declarations: Declaration[55,65] name="color" name[55,60] value[62,65]
      value: Ident[62,65] value="red"
  rules[2]: QualifiedRule[69,86] block[71,86]
    prelude[0]: Ident[69,70] value="c"
    prelude[1]: Whitespace[70,71] value=" "
    declarations: Declaration[73,83] name="color" name[73,78] value[80,83]
      value: Ident[80,83] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
}
/* stylelint-disable-next-line color-named */
b {
  color: red;
}
c {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
b,c{color:red}
```

## prints {"mode":"copy"}: code

```
a {}
/* stylelint-disable-next-line color-named */
b { color: red; }
c { color: red; }
```
