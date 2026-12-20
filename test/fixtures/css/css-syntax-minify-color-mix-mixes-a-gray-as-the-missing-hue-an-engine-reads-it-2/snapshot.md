## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,24] comma[24,25] hash[25,29|26,29]# whitespace[29,30] percentage[30,33|30,32]integer comma[33,34] hash[34,38|35,38]# right-parenthesis[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[1,40]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,39] name="color" name[2,7] value[8,39]
      value: Function[8,39] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,24] value="hsl"
        value[3]: Comma[24,25] value=","
        value[4]: Hash[25,29] value="ff0" id name[26,29]
        value[5]: Whitespace[29,30] value=" "
        value[6]: Percentage[30,33] value=12 integer value[30,32]
        value[7]: Comma[33,34] value=","
        value[8]: Hash[34,38] value="fff" id name[35,38]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in hsl, #ff0 12%, #fff);
}

```

## prints {"mode":"minify"}: code

```
a{color:#f2f2ee}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in hsl,#ff0 12%,#fff)}
```
