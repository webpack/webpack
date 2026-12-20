## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] hash[8,17|9,17]# semicolon[17,18] ident[18,23] colon[23,24] function[24,34|24,33] ident[34,36] whitespace[36,37] ident[37,41] comma[41,42] function[42,48|42,47] percentage[48,53|48,52]number whitespace[53,54] number[54,58]number whitespace[58,59] number[59,65]number right-parenthesis[65,66] whitespace[66,67] percentage[67,70|67,69]integer comma[70,71] hash[71,76|72,76] right-parenthesis[76,77] right-curly-bracket[77,78] end=78
```

## parses: tree

```
Stylesheet[0,78]
  rules: QualifiedRule[0,78] block[1,78]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,17] name="color" name[2,7] value[8,17]
      value: Hash[8,17] value="fb2c3680" id name[9,17]
    declarations[1]: Declaration[18,77] name="color" name[18,23] value[24,77]
      value: Function[24,77] name="color-mix" name[24,33]
        value[0]: Ident[34,36] value="in"
        value[1]: Whitespace[36,37] value=" "
        value[2]: Ident[37,41] value="srgb"
        value[3]: Comma[41,42] value=","
        value[4]: Function[42,66] name="oklch" name[42,47]
          value[0]: Percentage[48,53] value=63.7 value[48,52]
          value[1]: Whitespace[53,54] value=" "
          value[2]: Number[54,58] value=0.237 value[54,58]
          value[3]: Whitespace[58,59] value=" "
          value[4]: Number[59,65] value=25.331 value[59,65]
        value[5]: Whitespace[66,67] value=" "
        value[6]: Percentage[67,70] value=50 integer value[67,69]
        value[7]: Comma[70,71] value=","
        value[8]: Hash[71,76] value="0000" name[72,76]
```

## prints {"mode":"beautify"}: code

```
a {
  color: #fb2c3680;
  color: color-mix(in srgb, oklch(63.7% 0.237 25.331) 50%, #0000);
}

```

## prints {"mode":"minify"}: code

```
a{color:#fb2c3680;color:color-mix(in srgb,oklch(63.7% .237 25.331) 50%,#0000)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
a{color:#fb2c3680;color:color-mix(in srgb,oklch(63.7% .237 25.331) 50%,#0000)}
```

## prints {"mode":"copy"}: code

```
a{color:#fb2c3680;color:color-mix(in srgb,oklch(63.7% .237 25.331) 50%,#0000)}
```
