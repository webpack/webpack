## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,24] whitespace[24,25] ident[25,35] whitespace[35,36] ident[36,39] comma[39,40] function[40,44|40,43] number[44,47]integer whitespace[47,48] percentage[48,51|48,50]integer whitespace[51,52] percentage[52,55|52,54]integer right-parenthesis[55,56] comma[56,57] function[57,61|57,60] number[61,63]integer whitespace[63,64] percentage[64,67|64,66]integer whitespace[67,68] percentage[68,71|68,70]integer right-parenthesis[71,72] right-parenthesis[72,73] right-curly-bracket[73,74] end=74
```

## parses: tree

```
Stylesheet[0,74]
  rules: QualifiedRule[0,74] block[1,74]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,73] name="color" name[2,7] value[8,73]
      value: Function[8,73] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,24] value="hsl"
        value[3]: Whitespace[24,25] value=" "
        value[4]: Ident[25,35] value="decreasing"
        value[5]: Whitespace[35,36] value=" "
        value[6]: Ident[36,39] value="hue"
        value[7]: Comma[39,40] value=","
        value[8]: Function[40,56] name="hsl" name[40,43]
          value[0]: Number[44,47] value=300 integer value[44,47]
          value[1]: Whitespace[47,48] value=" "
          value[2]: Percentage[48,51] value=50 integer value[48,50]
          value[3]: Whitespace[51,52] value=" "
          value[4]: Percentage[52,55] value=50 integer value[52,54]
        value[9]: Comma[56,57] value=","
        value[10]: Function[57,72] name="hsl" name[57,60]
          value[0]: Number[61,63] value=10 integer value[61,63]
          value[1]: Whitespace[63,64] value=" "
          value[2]: Percentage[64,67] value=50 integer value[64,66]
          value[3]: Whitespace[67,68] value=" "
          value[4]: Percentage[68,71] value=50 integer value[68,70]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in hsl decreasing hue, hsl(300 50% 50%), hsl(10 50% 50%));
}

```

## prints {"mode":"minify"}: code

```
a{color:#40bf8a}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in hsl decreasing hue,hsl(300 50% 50%),hsl(10 50% 50%))}
```
