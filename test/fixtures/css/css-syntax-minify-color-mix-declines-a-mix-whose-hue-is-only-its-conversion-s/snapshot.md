## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,24] comma[24,25] function[25,29|25,28] number[29,31]integer whitespace[31,32] number[32,33]integer whitespace[33,34] number[34,37]integer right-parenthesis[37,38] whitespace[38,39] percentage[39,42|39,41]integer comma[42,43] function[43,49|43,48] number[49,56]number whitespace[56,57] number[57,64]number whitespace[64,65] number[65,72]number right-parenthesis[72,73] right-parenthesis[73,74] right-curly-bracket[74,75] end=75
```

## parses: tree

```
Stylesheet[0,75]
  rules: QualifiedRule[0,75] block[1,75]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,74] name="color" name[2,7] value[8,74]
      value: Function[8,74] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,24] value="hsl"
        value[3]: Comma[24,25] value=","
        value[4]: Function[25,38] name="lch" name[25,28]
          value[0]: Number[29,31] value=50 integer value[29,31]
          value[1]: Whitespace[31,32] value=" "
          value[2]: Number[32,33] value=0 integer value[32,33]
          value[3]: Whitespace[33,34] value=" "
          value[4]: Number[34,37] value=200 integer value[34,37]
        value[5]: Whitespace[38,39] value=" "
        value[6]: Percentage[39,42] value=50 integer value[39,41]
        value[7]: Comma[42,43] value=","
        value[8]: Function[43,73] name="oklch" name[43,48]
          value[0]: Number[49,56] value=0.280497 value[49,56]
          value[1]: Whitespace[56,57] value=" "
          value[2]: Number[57,64] value=0.052616 value[57,64]
          value[3]: Whitespace[64,65] value=" "
          value[4]: Number[65,72] value=353.043 value[65,72]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in hsl, lch(50 0 200) 50%, oklch(0.280497 0.052616 353.043));
}

```

## prints {"mode":"minify"}: code

```
a{color:color-mix(in hsl,lch(50 0 200) 50%,oklch(.280497 .052616 353.043))}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in hsl,lch(50 0 200) 50%,oklch(.280497 .052616 353.043))}
```
