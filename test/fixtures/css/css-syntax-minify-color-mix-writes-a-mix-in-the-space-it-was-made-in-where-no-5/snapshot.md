## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,26] comma[26,27] whitespace[27,28] function[28,34|28,33] percentage[34,37|34,36]integer whitespace[37,38] number[38,40]number whitespace[40,41] number[41,43]integer right-parenthesis[43,44] whitespace[44,45] percentage[45,48|45,47]integer comma[48,49] whitespace[49,50] function[50,56|50,55] percentage[56,59|56,58]integer whitespace[59,60] number[60,62]number whitespace[62,63] number[63,66]integer whitespace[66,67] delim[67,68] whitespace[68,69] number[69,71]number right-parenthesis[71,72] right-parenthesis[72,73] right-curly-bracket[73,74] end=74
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
        value[2]: Ident[21,26] value="oklch"
        value[3]: Comma[26,27] value=","
        value[4]: Whitespace[27,28] value=" "
        value[5]: Function[28,44] name="oklch" name[28,33]
          value[0]: Percentage[34,37] value=70 integer value[34,36]
          value[1]: Whitespace[37,38] value=" "
          value[2]: Number[38,40] value=0.3 value[38,40]
          value[3]: Whitespace[40,41] value=" "
          value[4]: Number[41,43] value=30 integer value[41,43]
        value[6]: Whitespace[44,45] value=" "
        value[7]: Percentage[45,48] value=30 integer value[45,47]
        value[8]: Comma[48,49] value=","
        value[9]: Whitespace[49,50] value=" "
        value[10]: Function[50,72] name="oklch" name[50,55]
          value[0]: Percentage[56,59] value=50 integer value[56,58]
          value[1]: Whitespace[59,60] value=" "
          value[2]: Number[60,62] value=0.2 value[60,62]
          value[3]: Whitespace[62,63] value=" "
          value[4]: Number[63,66] value=250 integer value[63,66]
          value[5]: Whitespace[66,67] value=" "
          value[6]: Delim[67,68] value="/"
          value[7]: Whitespace[68,69] value=" "
          value[8]: Number[69,71] value=0.5 value[69,71]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in oklch, oklch(70% 0.3 30) 30%, oklch(50% 0.2 250 / 0.5));
}

```

## prints {"mode":"minify"}: code

```
a{color:oklch(.592308 .246154 292/.65)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in oklch, oklch(70% .3 30) 30%, oklch(50% .2 250 / .5))}
```
