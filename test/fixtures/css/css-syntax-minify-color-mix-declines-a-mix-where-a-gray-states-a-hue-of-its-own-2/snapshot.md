## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,24] comma[24,25] hash[25,29|26,29] whitespace[29,30] percentage[30,34|30,33]number comma[34,35] function[35,41|35,40] number[41,48]number whitespace[48,49] number[49,56]number whitespace[56,57] number[57,64]number right-parenthesis[64,65] right-parenthesis[65,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: QualifiedRule[0,67] block[1,67]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,66] name="color" name[2,7] value[8,66]
      value: Function[8,66] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,24] value="hsl"
        value[3]: Comma[24,25] value=","
        value[4]: Hash[25,29] value="888" name[26,29]
        value[5]: Whitespace[29,30] value=" "
        value[6]: Percentage[30,34] value=7.3 value[30,33]
        value[7]: Comma[34,35] value=","
        value[8]: Function[35,65] name="oklch" name[35,40]
          value[0]: Number[41,48] value=0.280497 value[41,48]
          value[1]: Whitespace[48,49] value=" "
          value[2]: Number[49,56] value=0.052616 value[49,56]
          value[3]: Whitespace[56,57] value=" "
          value[4]: Number[57,64] value=353.043 value[57,64]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in hsl, #888 7.3%, oklch(0.280497 0.052616 353.043));
}

```

## prints {"mode":"minify"}: code

```
a{color:#442332}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in hsl,#888 7.3%,oklch(.280497 .052616 353.043))}
```
