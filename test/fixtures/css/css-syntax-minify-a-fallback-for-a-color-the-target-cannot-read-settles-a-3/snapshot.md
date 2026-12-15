## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,25] comma[25,26] function[26,32|26,31] percentage[32,37|32,36]number whitespace[37,38] number[38,42]number whitespace[42,43] number[43,49]number right-parenthesis[49,50] whitespace[50,51] percentage[51,54|51,53]integer comma[54,55] hash[55,60|56,60] right-parenthesis[60,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules: QualifiedRule[0,62] block[1,62]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,61] name="color" name[2,7] value[8,61]
      value: Function[8,61] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,25] value="srgb"
        value[3]: Comma[25,26] value=","
        value[4]: Function[26,50] name="oklch" name[26,31]
          value[0]: Percentage[32,37] value=63.7 value[32,36]
          value[1]: Whitespace[37,38] value=" "
          value[2]: Number[38,42] value=0.237 value[38,42]
          value[3]: Whitespace[42,43] value=" "
          value[4]: Number[43,49] value=25.331 value[43,49]
        value[5]: Whitespace[50,51] value=" "
        value[6]: Percentage[51,54] value=50 integer value[51,53]
        value[7]: Comma[54,55] value=","
        value[8]: Hash[55,60] value="0000" name[56,60]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in srgb, oklch(63.7% 0.237 25.331) 50%, #0000);
}

```

## prints {"mode":"minify"}: code

```
a{color:color-mix(in srgb,oklch(63.7% .237 25.331) 50%,#0000)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
a{color:#fb2c3680;color:color-mix(in srgb,oklch(63.7% .237 25.331) 50%,#0000)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in srgb,oklch(63.7% .237 25.331) 50%,#0000)}
```
