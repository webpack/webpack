## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,26] comma[26,27] function[27,31|27,30] number[31,32]integer whitespace[32,33] percentage[33,37|33,36]integer whitespace[37,38] percentage[38,41|38,40]integer right-parenthesis[41,42] whitespace[42,43] percentage[43,46|43,45]integer comma[46,47] hash[47,51|48,51] right-parenthesis[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[1,53]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,52] name="color" name[2,7] value[8,52]
      value: Function[8,52] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,26] value="oklch"
        value[3]: Comma[26,27] value=","
        value[4]: Function[27,42] name="hsl" name[27,30]
          value[0]: Number[31,32] value=0 integer value[31,32]
          value[1]: Whitespace[32,33] value=" "
          value[2]: Percentage[33,37] value=100 integer value[33,36]
          value[3]: Whitespace[37,38] value=" "
          value[4]: Percentage[38,41] value=50 integer value[38,40]
        value[5]: Whitespace[42,43] value=" "
        value[6]: Percentage[43,46] value=20 integer value[43,45]
        value[7]: Comma[46,47] value=","
        value[8]: Hash[47,51] value="00f" name[48,51]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in oklch, hsl(0 100% 50%) 20%, #00f);
}

```

## prints {"mode":"minify"}: code

```
a{color:color-mix(in oklch,hsl(0 100% 50%) 20%,#00f)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in oklch,hsl(0 100% 50%) 20%,#00f)}
```
