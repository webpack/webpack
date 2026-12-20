## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,26] comma[26,27] function[27,33|27,32] percentage[33,36|33,35]integer whitespace[36,37] number[37,38]integer whitespace[38,39] number[39,41]integer right-parenthesis[41,42] comma[42,43] ident[43,46] right-parenthesis[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[1,48]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,47] name="color" name[2,7] value[8,47]
      value: Function[8,47] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,26] value="oklch"
        value[3]: Comma[26,27] value=","
        value[4]: Function[27,42] name="oklch" name[27,32]
          value[0]: Percentage[33,36] value=50 integer value[33,35]
          value[1]: Whitespace[36,37] value=" "
          value[2]: Number[37,38] value=0 integer value[37,38]
          value[3]: Whitespace[38,39] value=" "
          value[4]: Number[39,41] value=30 integer value[39,41]
        value[5]: Comma[42,43] value=","
        value[6]: Ident[43,46] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in oklch, oklch(50% 0 30), red);
}

```

## prints {"mode":"minify"}: code

```
a{color:color-mix(in oklch,oklch(50% 0 30),red)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in oklch,oklch(50% 0 30),red)}
```
