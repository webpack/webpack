## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,26] comma[26,27] function[27,31|27,30] number[31,37]number whitespace[37,38] percentage[38,43|38,42]number whitespace[43,44] percentage[44,50|44,49]number right-parenthesis[50,51] whitespace[51,52] percentage[52,55|52,54]integer comma[55,56] ident[56,59] right-parenthesis[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: QualifiedRule[0,61] block[1,61]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,60] name="color" name[2,7] value[8,60]
      value: Function[8,60] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,26] value="oklch"
        value[3]: Comma[26,27] value=","
        value[4]: Function[27,51] name="hsl" name[27,30]
          value[0]: Number[31,37] value=209.32 value[31,37]
          value[1]: Whitespace[37,38] value=" "
          value[2]: Percentage[38,43] value=16.5 value[38,42]
          value[3]: Whitespace[43,44] value=" "
          value[4]: Percentage[44,50] value=53.41 value[44,49]
        value[5]: Whitespace[51,52] value=" "
        value[6]: Percentage[52,55] value=20 integer value[52,54]
        value[7]: Comma[55,56] value=","
        value[8]: Ident[56,59] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in oklch, hsl(209.32 16.5% 53.41%) 20%, red);
}

```

## prints {"mode":"minify"}: code

```
a{color:color-mix(in oklch,hsl(209.32 16.5% 53.41%) 20%,red)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in oklch,hsl(209.32 16.5% 53.41%) 20%,red)}
```
