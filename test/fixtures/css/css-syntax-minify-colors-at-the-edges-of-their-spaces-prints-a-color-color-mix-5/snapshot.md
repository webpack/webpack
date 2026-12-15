## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,24] comma[24,25] function[25,29|25,28] percentage[29,32|29,31]integer whitespace[32,33] number[33,34]integer whitespace[34,35] number[35,37]integer right-parenthesis[37,38] comma[38,39] ident[39,42] right-parenthesis[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[1,44]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,43] name="color" name[2,7] value[8,43]
      value: Function[8,43] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,24] value="lch"
        value[3]: Comma[24,25] value=","
        value[4]: Function[25,38] name="lch" name[25,28]
          value[0]: Percentage[29,32] value=50 integer value[29,31]
          value[1]: Whitespace[32,33] value=" "
          value[2]: Number[33,34] value=0 integer value[33,34]
          value[3]: Whitespace[34,35] value=" "
          value[4]: Number[35,37] value=30 integer value[35,37]
        value[5]: Comma[38,39] value=","
        value[6]: Ident[39,42] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in lch, lch(50% 0 30), red);
}

```

## prints {"mode":"minify"}: code

```
a{color:color-mix(in lch,lch(50% 0 30),red)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in lch,lch(50% 0 30),red)}
```
