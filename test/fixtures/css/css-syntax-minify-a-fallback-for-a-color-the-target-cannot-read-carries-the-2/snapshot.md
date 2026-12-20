## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] number[13,14]integer whitespace[14,15] number[15,16]integer whitespace[16,17] dimension[17,20|17,18|18,20]integer whitespace[20,21] function[21,25|21,24] percentage[25,28|25,27]integer whitespace[28,29] number[29,31]integer whitespace[31,32] number[32,34]integer right-parenthesis[34,35] comma[35,36] number[36,37]integer whitespace[37,38] number[38,39]integer whitespace[39,40] dimension[40,43|40,41|41,43]integer whitespace[43,44] function[44,50|44,49] number[50,53]number whitespace[53,54] number[54,57]number whitespace[57,58] number[58,60]integer right-parenthesis[60,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules: QualifiedRule[0,62] block[1,62]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,61] name="box-shadow" name[2,12] value[13,61]
      value[0]: Number[13,14] value=0 integer value[13,14]
      value[1]: Whitespace[14,15] value=" "
      value[2]: Number[15,16] value=0 integer value[15,16]
      value[3]: Whitespace[16,17] value=" "
      value[4]: Dimension[17,20] name="px" value=2 integer name[18,20] value[17,18]
      value[5]: Whitespace[20,21] value=" "
      value[6]: Function[21,35] name="lab" name[21,24]
        value[0]: Percentage[25,28] value=50 integer value[25,27]
        value[1]: Whitespace[28,29] value=" "
        value[2]: Number[29,31] value=20 integer value[29,31]
        value[3]: Whitespace[31,32] value=" "
        value[4]: Number[32,34] value=30 integer value[32,34]
      value[7]: Comma[35,36] value=","
      value[8]: Number[36,37] value=0 integer value[36,37]
      value[9]: Whitespace[37,38] value=" "
      value[10]: Number[38,39] value=0 integer value[38,39]
      value[11]: Whitespace[39,40] value=" "
      value[12]: Dimension[40,43] name="px" value=4 integer name[41,43] value[40,41]
      value[13]: Whitespace[43,44] value=" "
      value[14]: Function[44,61] name="oklch" name[44,49]
        value[0]: Number[50,53] value=0.6 value[50,53]
        value[1]: Whitespace[53,54] value=" "
        value[2]: Number[54,57] value=0.1 value[54,57]
        value[3]: Whitespace[57,58] value=" "
        value[4]: Number[58,60] value=90 integer value[58,60]
```

## prints {"mode":"beautify"}: code

```
a {
  box-shadow:
    0 0 2px lab(50% 20 30),
    0 0 4px oklch(0.6 0.1 90);
}

```

## prints {"mode":"minify"}: code

```
a{box-shadow:0 0 2px lab(50% 20 30),0 0 4px oklch(.6 .1 90)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{box-shadow:0 0 2px#a16945,0 0 4px#977d30;box-shadow:0 0 2px lab(50% 20 30),0 0 4px oklch(.6 .1 90)}
```

## prints {"mode":"copy"}: code

```
a{box-shadow:0 0 2px lab(50% 20 30),0 0 4px oklch(0.6 0.1 90)}
```
