## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] percentage[15,21|15,20]number whitespace[21,22] number[22,25]number whitespace[25,26] number[26,29]integer comment[29,40|31,38|29,31]/* right-parenthesis[40,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[2,43]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,42] name="color" name[4,9] value[11,41]
      value: Function[11,41] name="lch" name[11,14]
        value[0]: Percentage[15,21] value=56.29 value[15,20]
        value[1]: Whitespace[21,22] value=" "
        value[2]: Number[22,25] value=0.1 value[22,25]
        value[3]: Whitespace[25,26] value=" "
        value[4]: Number[26,29] value=241 integer value[26,29]
```

## prints {"mode":"beautify"}: code

```
a {
  color: lch(56.29% 0.1 241 /*comment*/);
}

```

## prints {"mode":"minify"}: code

```
a{color:#878787}
```

## prints {"mode":"copy"}: code

```
a { color: lch(56.29% 0.1 241/*comment*/) }
```
