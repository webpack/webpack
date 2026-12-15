## tokenizes: tokens

```
comment[0,38|2,36|0,2]/* whitespace[38,39] ident[39,40] whitespace[40,41] left-curly-bracket[41,42] whitespace[42,43] ident[43,48] colon[48,49] whitespace[49,50] ident[50,53] semicolon[53,54] whitespace[54,55] right-curly-bracket[55,56] whitespace[56,58] comment[58,85|60,83|58,60]/* whitespace[85,86] ident[86,87] whitespace[87,88] left-curly-bracket[88,89] whitespace[89,90] ident[90,95] colon[95,96] whitespace[96,97] ident[97,100] semicolon[100,101] whitespace[101,102] right-curly-bracket[102,103] whitespace[103,105] end=105
```

## parses: tree

```
Stylesheet[38,105]
  rules[0]: QualifiedRule[39,56] block[41,56]
    prelude[0]: Ident[39,40] value="a"
    prelude[1]: Whitespace[40,41] value=" "
    declarations: Declaration[43,53] name="color" name[43,48] value[50,53]
      value: Ident[50,53] value="red"
  rules[1]: QualifiedRule[86,103] block[88,103]
    prelude[0]: Ident[86,87] value="a"
    prelude[1]: Whitespace[87,88] value=" "
    declarations: Declaration[90,100] name="color" name[90,95] value[97,100]
      value: Ident[97,100] value="red"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable block-no-empty */
a {
  color: red;
}

/* stylelint-disable foo */
a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{color:red}
```

## prints {"mode":"copy"}: code

```
/* stylelint-disable block-no-empty */
a { color: red; }

/* stylelint-disable foo */
a { color: red; }


```
