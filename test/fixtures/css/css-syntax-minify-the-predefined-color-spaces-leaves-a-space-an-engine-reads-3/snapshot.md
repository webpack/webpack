## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,25] comma[25,26] function[26,32|26,31] ident[32,39] whitespace[39,40] number[40,42]number whitespace[42,43] number[43,45]number whitespace[45,46] number[46,48]number right-parenthesis[48,49] comma[49,50] ident[50,53] right-parenthesis[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[1,55]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,54] name="color" name[2,7] value[8,54]
      value: Function[8,54] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,25] value="srgb"
        value[3]: Comma[25,26] value=","
        value[4]: Function[26,49] name="color" name[26,31]
          value[0]: Ident[32,39] value="a98-rgb"
          value[1]: Whitespace[39,40] value=" "
          value[2]: Number[40,42] value=0.5 value[40,42]
          value[3]: Whitespace[42,43] value=" "
          value[4]: Number[43,45] value=0.5 value[43,45]
          value[5]: Whitespace[45,46] value=" "
          value[6]: Number[46,48] value=0.5 value[46,48]
        value[5]: Comma[49,50] value=","
        value[6]: Ident[50,53] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in srgb, color(a98-rgb 0.5 0.5 0.5), red);
}

```

## prints {"mode":"minify"}: code

```
a{color:color-mix(in srgb,color(a98-rgb .5 .5 .5),red)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in srgb,color(a98-rgb .5 .5 .5),red)}
```
