## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,8] delim[8,9] ident[9,14] whitespace[14,15] colon[15,16] whitespace[16,17] ident[17,22] semicolon[22,23] whitespace[23,28] ident[28,39] colon[39,40] whitespace[40,41] ident[41,46] semicolon[46,47] whitespace[47,52] ident[52,61] comment[61,65|63,63|61,63]/* colon[65,66] whitespace[66,67] ident[67,70] semicolon[70,71] whitespace[71,76] delim[76,77] left-parenthesis[77,78] ident[78,81] right-parenthesis[81,82] ident[82,87] colon[87,88] whitespace[88,89] percentage[89,93|89,92]integer semicolon[93,94] whitespace[94,95] right-curly-bracket[95,96] whitespace[96,97] end=97
```

## parses: tree

```
Stylesheet[0,97]
  rules: QualifiedRule[0,96] block[2,96]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[28,46] name="_background" name[28,39] value[41,46]
      value: Ident[41,46] value="white"
    declarations[1]: Declaration[52,70] name="font-size" name[52,61] value[67,70]
      value: Ident[67,70] value="big"
```

## parses: errors

```
warning[22,23]:missing-qualified-rule-block warning[93,94]:missing-qualified-rule-block
```

## prints {"mode":"beautify"}: code

```
a {
  *color: black;
  _background: white;
  font-size/**/: big;
  $(var)-size: 100%;
}

```

## prints {"mode":"minify"}: code

```
a{*color : black;_background:white;font-size:big;$(var)-size: 100%}
```

## prints {"mode":"copy"}: code

```
a {
    *color : black;
    _background: white;
    font-size/**/: big;
    $(var)-size: 100%;
}

```
