## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] percentage[15,20|15,19]number whitespace[20,21] number[21,24]number whitespace[24,25] number[25,28]integer comment[28,39|30,37|28,30]/* right-parenthesis[39,40] whitespace[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[2,42]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,41] name="color" name[4,9] value[11,40]
      value: Function[11,40] name="lch" name[11,14]
        value[0]: Percentage[15,20] value=52.9 value[15,19]
        value[1]: Whitespace[20,21] value=" "
        value[2]: Number[21,24] value=0.1 value[21,24]
        value[3]: Whitespace[24,25] value=" "
        value[4]: Number[25,28] value=241 integer value[25,28]
```

## prints {"mode":"beautify"}: code

```
a {
  color: lch(52.9% 0.1 241 /*comment*/);
}

```

## prints {"mode":"minify"}: code

```
a{color:lch(52.9% .1 241)}
```

## prints {"mode":"copy"}: code

```
a { color: lch(52.9% 0.1 241/*comment*/) }
```
