## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] number[15,19]number whitespace[19,20] number[20,23]number whitespace[23,24] number[24,27]integer comment[27,38|29,36|27,29]/* right-parenthesis[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[2,41]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,40] name="color" name[4,9] value[11,39]
      value: Function[11,39] name="lch" name[11,14]
        value[0]: Number[15,19] value=52.9 value[15,19]
        value[1]: Whitespace[19,20] value=" "
        value[2]: Number[20,23] value=0.1 value[20,23]
        value[3]: Whitespace[23,24] value=" "
        value[4]: Number[24,27] value=241 integer value[24,27]
```

## prints {"mode":"beautify"}: code

```
a {
  color: lch(52.9 0.1 241 /*comment*/);
}

```

## prints {"mode":"minify"}: code

```
a{color:lch(52.9 .1 241)}
```

## prints {"mode":"copy"}: code

```
a { color: lch(52.9 0.1 241/*comment*/) }
```
