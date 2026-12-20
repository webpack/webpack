## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,24] comma[24,25] function[25,29|25,28] number[29,35]number whitespace[35,36] percentage[36,42|36,41]number whitespace[42,43] percentage[43,49|43,48]number right-parenthesis[49,50] whitespace[50,51] percentage[51,55|51,54]number comma[55,56] function[56,62|56,61] number[62,69]number whitespace[69,70] number[70,77]number whitespace[77,78] number[78,85]number right-parenthesis[85,86] right-parenthesis[86,87] right-curly-bracket[87,88] end=88
```

## parses: tree

```
Stylesheet[0,88]
  rules: QualifiedRule[0,88] block[1,88]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,87] name="color" name[2,7] value[8,87]
      value: Function[8,87] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,24] value="hsl"
        value[3]: Comma[24,25] value=","
        value[4]: Function[25,50] name="hwb" name[25,28]
          value[0]: Number[29,35] value=322.26 value[29,35]
          value[1]: Whitespace[35,36] value=" "
          value[2]: Percentage[36,42] value=56.57 value[36,41]
          value[3]: Whitespace[42,43] value=" "
          value[4]: Percentage[43,49] value=49.83 value[43,48]
        value[5]: Whitespace[50,51] value=" "
        value[6]: Percentage[51,55] value=7.3 value[51,54]
        value[7]: Comma[55,56] value=","
        value[8]: Function[56,86] name="oklch" name[56,61]
          value[0]: Number[62,69] value=0.280497 value[62,69]
          value[1]: Whitespace[69,70] value=" "
          value[2]: Number[70,77] value=0.052616 value[70,77]
          value[3]: Whitespace[77,78] value=" "
          value[4]: Number[78,85] value=353.043 value[78,85]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(
    in hsl,
    hwb(322.26 56.57% 49.83%) 7.3%,
    oklch(0.280497 0.052616 353.043)
  );
}

```

## prints {"mode":"minify"}: code

```
a{color:color-mix(in hsl,hwb(322.26 56.57% 49.83%) 7.3%,oklch(.280497 .052616 353.043))}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in hsl,hwb(322.26 56.57% 49.83%) 7.3%,oklch(.280497 .052616 353.043))}
```
