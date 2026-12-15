## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,24] comma[24,25] ident[25,28] whitespace[28,29] percentage[29,32|29,31]integer comma[32,33] hash[33,37|34,37] whitespace[37,38] percentage[38,41|38,40]integer right-parenthesis[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[1,43]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,42] name="color" name[2,7] value[8,42]
      value: Function[8,42] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,24] value="hsl"
        value[3]: Comma[24,25] value=","
        value[4]: Ident[25,28] value="red"
        value[5]: Whitespace[28,29] value=" "
        value[6]: Percentage[29,32] value=60 integer value[29,31]
        value[7]: Comma[32,33] value=","
        value[8]: Hash[33,37] value="00f" name[34,37]
        value[9]: Whitespace[37,38] value=" "
        value[10]: Percentage[38,41] value=60 integer value[38,40]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in hsl, red 60%, #00f 60%);
}

```

## prints {"mode":"minify"}: code

```
a{color:#f0f}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in hsl,red 60%,#00f 60%)}
```
