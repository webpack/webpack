## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,26] comma[26,27] function[27,33|27,32] percentage[33,36|33,35]integer whitespace[36,37] number[37,39]number whitespace[39,40] number[40,42]integer right-parenthesis[42,43] comma[43,44] function[44,50|44,49] percentage[50,53|50,52]integer whitespace[53,54] number[54,56]number whitespace[56,57] number[57,60]integer right-parenthesis[60,61] right-parenthesis[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules: QualifiedRule[0,63] block[1,63]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,62] name="color" name[2,7] value[8,62]
      value: Function[8,62] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,26] value="oklch"
        value[3]: Comma[26,27] value=","
        value[4]: Function[27,43] name="oklch" name[27,32]
          value[0]: Percentage[33,36] value=70 integer value[33,35]
          value[1]: Whitespace[36,37] value=" "
          value[2]: Number[37,39] value=0.3 value[37,39]
          value[3]: Whitespace[39,40] value=" "
          value[4]: Number[40,42] value=30 integer value[40,42]
        value[5]: Comma[43,44] value=","
        value[6]: Function[44,61] name="oklch" name[44,49]
          value[0]: Percentage[50,53] value=50 integer value[50,52]
          value[1]: Whitespace[53,54] value=" "
          value[2]: Number[54,56] value=0.2 value[54,56]
          value[3]: Whitespace[56,57] value=" "
          value[4]: Number[57,60] value=250 integer value[57,60]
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

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{color:#bd33da;color:color-mix(in oklch,oklch(70% .3 30),oklch(50% .2 250))}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in oklch,oklch(70% .3 30),oklch(50% .2 250))}
```
