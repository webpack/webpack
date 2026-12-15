## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,24] comma[24,25] function[25,29|25,28] number[29,31]integer whitespace[31,32] number[32,33]integer whitespace[33,34] number[34,35]integer right-parenthesis[35,36] whitespace[36,37] percentage[37,40|37,39]integer comma[40,41] function[41,47|41,46] number[47,54]number whitespace[54,55] number[55,62]number whitespace[62,63] number[63,70]number right-parenthesis[70,71] right-parenthesis[71,72] right-curly-bracket[72,73] end=73
```

## parses: tree

```
Stylesheet[0,73]
  rules: QualifiedRule[0,73] block[1,73]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,72] name="color" name[2,7] value[8,72]
      value: Function[8,72] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,24] value="hsl"
        value[3]: Comma[24,25] value=","
        value[4]: Function[25,36] name="lab" name[25,28]
          value[0]: Number[29,31] value=50 integer value[29,31]
          value[1]: Whitespace[31,32] value=" "
          value[2]: Number[32,33] value=0 integer value[32,33]
          value[3]: Whitespace[33,34] value=" "
          value[4]: Number[34,35] value=0 integer value[34,35]
        value[5]: Whitespace[36,37] value=" "
        value[6]: Percentage[37,40] value=50 integer value[37,39]
        value[7]: Comma[40,41] value=","
        value[8]: Function[41,71] name="oklch" name[41,46]
          value[0]: Number[47,54] value=0.280497 value[47,54]
          value[1]: Whitespace[54,55] value=" "
          value[2]: Number[55,62] value=0.052616 value[55,62]
          value[3]: Whitespace[62,63] value=" "
          value[4]: Number[63,70] value=353.043 value[63,70]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in hsl, lab(50 0 0) 50%, oklch(0.280497 0.052616 353.043));
}

```

## prints {"mode":"minify"}: code

```
a{color:color-mix(in hsl,lab(50 0 0) 50%,oklch(.280497 .052616 353.043))}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in hsl,lab(50 0 0) 50%,oklch(.280497 .052616 353.043))}
```
