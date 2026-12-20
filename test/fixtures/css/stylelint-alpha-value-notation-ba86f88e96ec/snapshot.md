## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] ident[15,19] whitespace[19,20] function[20,24|20,23] number[24,25]integer whitespace[25,26] number[26,27]integer whitespace[27,28] number[28,29]integer right-parenthesis[29,30] whitespace[30,31] percentage[31,37|31,36]number whitespace[37,38] number[38,43]number whitespace[43,44] number[44,46]integer whitespace[46,47] delim[47,48] whitespace[48,49] function[49,53|49,52] ident[53,60] right-parenthesis[60,61] right-parenthesis[61,62] whitespace[62,63] right-curly-bracket[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules: QualifiedRule[0,64] block[2,64]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,63] name="color" name[4,9] value[11,62]
      value: Function[11,62] name="lch" name[11,14]
        value[0]: Ident[15,19] value="from"
        value[1]: Whitespace[19,20] value=" "
        value[2]: Function[20,30] name="rgb" name[20,23]
          value[0]: Number[24,25] value=0 integer value[24,25]
          value[1]: Whitespace[25,26] value=" "
          value[2]: Number[26,27] value=0 integer value[26,27]
          value[3]: Whitespace[27,28] value=" "
          value[4]: Number[28,29] value=0 integer value[28,29]
        value[3]: Whitespace[30,31] value=" "
        value[4]: Percentage[31,37] value=56.29 value[31,36]
        value[5]: Whitespace[37,38] value=" "
        value[6]: Number[38,43] value=19.86 value[38,43]
        value[7]: Whitespace[43,44] value=" "
        value[8]: Number[44,46] value=10 integer value[44,46]
        value[9]: Whitespace[46,47] value=" "
        value[10]: Delim[47,48] value="/"
        value[11]: Whitespace[48,49] value=" "
        value[12]: Function[49,61] name="var" name[49,52]
          value: Ident[53,60] value="--alpha"
```

## prints {"mode":"beautify"}: code

```
a {
  color: lch(from rgb(0 0 0) 56.29% 19.86 10 / var(--alpha));
}

```

## prints {"mode":"minify"}: code

```
a{color:lch(from #000 56.29% 19.86 10 / var(--alpha))}
```

## prints {"mode":"copy"}: code

```
a { color: lch(from rgb(0 0 0) 56.29% 19.86 10 / var(--alpha)) }
```
