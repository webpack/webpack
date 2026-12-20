## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,24] comma[24,25] hash[25,32|26,32] comma[32,33] hash[33,37|34,37]# whitespace[37,38] percentage[38,41|38,40]integer right-parenthesis[41,42] right-curly-bracket[42,43] end=43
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
        value[4]: Hash[25,32] value="808080" name[26,32]
        value[5]: Comma[32,33] value=","
        value[6]: Hash[33,37] value="ff0" id name[34,37]
        value[7]: Whitespace[37,38] value=" "
        value[8]: Percentage[38,41] value=88 integer value[38,40]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in hsl, #808080, #ff0 88%);
}

```

## prints {"mode":"minify"}: code

```
a{color:#f0f00f}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in hsl,#808080,#ff0 88%)}
```
