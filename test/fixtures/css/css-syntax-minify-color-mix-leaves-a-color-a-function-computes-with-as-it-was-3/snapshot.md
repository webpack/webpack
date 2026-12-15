## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,25] comma[25,26] function[26,30|26,29] number[30,36]number whitespace[36,37] percentage[37,42|37,41]number whitespace[42,43] percentage[43,49|43,48]number right-parenthesis[49,50] whitespace[50,51] percentage[51,54|51,53]integer comma[54,55] ident[55,58] right-parenthesis[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: QualifiedRule[0,60] block[1,60]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,59] name="color" name[2,7] value[8,59]
      value: Function[8,59] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,25] value="srgb"
        value[3]: Comma[25,26] value=","
        value[4]: Function[26,50] name="hsl" name[26,29]
          value[0]: Number[30,36] value=209.32 value[30,36]
          value[1]: Whitespace[36,37] value=" "
          value[2]: Percentage[37,42] value=16.5 value[37,41]
          value[3]: Whitespace[42,43] value=" "
          value[4]: Percentage[43,49] value=53.41 value[43,48]
        value[5]: Whitespace[50,51] value=" "
        value[6]: Percentage[51,54] value=20 integer value[51,53]
        value[7]: Comma[54,55] value=","
        value[8]: Ident[55,58] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in srgb, hsl(209.32 16.5% 53.41%) 20%, red);
}

```

## prints {"mode":"minify"}: code

```
a{color:#e31b1f}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in srgb,hsl(209.32 16.5% 53.41%) 20%,red)}
```
