## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,24] comma[24,25] function[25,29|25,28] number[29,31]integer whitespace[31,32] number[32,33]integer whitespace[33,34] number[34,37]integer right-parenthesis[37,38] whitespace[38,39] percentage[39,43|39,42]number comma[43,44] function[44,50|44,49] number[50,57]number whitespace[57,58] number[58,65]number whitespace[65,66] number[66,73]number right-parenthesis[73,74] right-parenthesis[74,75] right-curly-bracket[75,76] end=76
```

## parses: tree

```
Stylesheet[0,76]
  rules: QualifiedRule[0,76] block[1,76]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,75] name="color" name[2,7] value[8,75]
      value: Function[8,75] name="color-mix" name[8,17]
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
        value[6]: Percentage[39,43] value=7.3 value[39,42]
        value[7]: Comma[43,44] value=","
        value[8]: Function[44,74] name="oklch" name[44,49]
          value[0]: Number[50,57] value=0.280497 value[50,57]
          value[1]: Whitespace[57,58] value=" "
          value[2]: Number[58,65] value=0.052616 value[58,65]
          value[3]: Whitespace[65,66] value=" "
          value[4]: Number[66,73] value=353.043 value[66,73]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(
    in hsl,
    lch(50 0 200) 7.3%,
    oklch(0.280497 0.052616 353.043)
  );
}

```

## prints {"mode":"minify"}: code

```
a{color:color-mix(in hsl,lch(50 0 200) 7.3%,oklch(.280497 .052616 353.043))}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in hsl,lch(50 0 200) 7.3%,oklch(.280497 .052616 353.043))}
```
