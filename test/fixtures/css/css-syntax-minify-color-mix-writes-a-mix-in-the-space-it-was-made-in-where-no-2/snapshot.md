## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,26] comma[26,27] whitespace[27,28] function[28,34|28,33] percentage[34,37|34,36]integer whitespace[37,38] number[38,40]number whitespace[40,41] number[41,43]integer right-parenthesis[43,44] comma[44,45] whitespace[45,46] function[46,52|46,51] percentage[52,55|52,54]integer whitespace[55,56] number[56,58]number whitespace[58,59] number[59,62]integer right-parenthesis[62,63] right-parenthesis[63,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules: QualifiedRule[0,65] block[1,65]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,64] name="color" name[2,7] value[8,64]
      value: Function[8,64] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,26] value="oklch"
        value[3]: Comma[26,27] value=","
        value[4]: Whitespace[27,28] value=" "
        value[5]: Function[28,44] name="oklch" name[28,33]
          value[0]: Percentage[34,37] value=70 integer value[34,36]
          value[1]: Whitespace[37,38] value=" "
          value[2]: Number[38,40] value=0.3 value[38,40]
          value[3]: Whitespace[40,41] value=" "
          value[4]: Number[41,43] value=30 integer value[41,43]
        value[6]: Comma[44,45] value=","
        value[7]: Whitespace[45,46] value=" "
        value[8]: Function[46,63] name="oklch" name[46,51]
          value[0]: Percentage[52,55] value=50 integer value[52,54]
          value[1]: Whitespace[55,56] value=" "
          value[2]: Number[56,58] value=0.2 value[56,58]
          value[3]: Whitespace[58,59] value=" "
          value[4]: Number[59,62] value=250 integer value[59,62]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in oklch, oklch(70% 0.3 30), oklch(50% 0.2 250));
}

```

## prints {"mode":"minify"}: code

```
a{color:oklch(.6 .25 320)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in oklch, oklch(70% .3 30), oklch(50% .2 250))}
```
