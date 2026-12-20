## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,26] whitespace[26,27] ident[27,33] whitespace[33,34] ident[34,37] comma[37,38] whitespace[38,39] function[39,45|39,44] percentage[45,48|45,47]integer whitespace[48,49] number[49,51]number whitespace[51,52] number[52,54]integer right-parenthesis[54,55] comma[55,56] whitespace[56,57] function[57,63|57,62] percentage[63,66|63,65]integer whitespace[66,67] number[67,69]number whitespace[69,70] number[70,73]integer right-parenthesis[73,74] right-parenthesis[74,75] right-curly-bracket[75,76] end=76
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
        value[2]: Ident[21,26] value="oklch"
        value[3]: Whitespace[26,27] value=" "
        value[4]: Ident[27,33] value="longer"
        value[5]: Whitespace[33,34] value=" "
        value[6]: Ident[34,37] value="hue"
        value[7]: Comma[37,38] value=","
        value[8]: Whitespace[38,39] value=" "
        value[9]: Function[39,55] name="oklch" name[39,44]
          value[0]: Percentage[45,48] value=70 integer value[45,47]
          value[1]: Whitespace[48,49] value=" "
          value[2]: Number[49,51] value=0.3 value[49,51]
          value[3]: Whitespace[51,52] value=" "
          value[4]: Number[52,54] value=30 integer value[52,54]
        value[10]: Comma[55,56] value=","
        value[11]: Whitespace[56,57] value=" "
        value[12]: Function[57,74] name="oklch" name[57,62]
          value[0]: Percentage[63,66] value=50 integer value[63,65]
          value[1]: Whitespace[66,67] value=" "
          value[2]: Number[67,69] value=0.2 value[67,69]
          value[3]: Whitespace[69,70] value=" "
          value[4]: Number[70,73] value=250 integer value[70,73]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in oklch longer hue, oklch(70% 0.3 30), oklch(50% 0.2 250));
}

```

## prints {"mode":"minify"}: code

```
a{color:oklch(.6 .25 140)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in oklch longer hue, oklch(70% .3 30), oklch(50% .2 250))}
```
