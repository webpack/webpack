## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,24] comma[24,25] ident[25,28] whitespace[28,29] percentage[29,33|29,32]integer comma[33,34] hash[34,38|35,38] whitespace[38,39] percentage[39,42|39,41]integer right-parenthesis[42,43] right-curly-bracket[43,44] end=44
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
        value[2]: Ident[21,24] value="hsl"
        value[3]: Comma[24,25] value=","
        value[4]: Ident[25,28] value="red"
        value[5]: Whitespace[28,29] value=" "
        value[6]: Percentage[29,33] value=150 integer value[29,32]
        value[7]: Comma[33,34] value=","
        value[8]: Hash[34,38] value="00f" name[35,38]
        value[9]: Whitespace[38,39] value=" "
        value[10]: Percentage[39,42] value=20 integer value[39,41]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in hsl, red 150%, #00f 20%);
}

```

## prints {"mode":"minify"}: code

```
a{color:color-mix(in hsl,red 150%,#00f 20%)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in hsl,red 150%,#00f 20%)}
```
