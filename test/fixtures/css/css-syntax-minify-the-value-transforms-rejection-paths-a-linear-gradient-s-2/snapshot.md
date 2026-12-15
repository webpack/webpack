## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] ident[29,31] whitespace[31,32] ident[32,38] comma[38,39] hash[39,43|40,43]# comma[43,44] hash[44,48|45,48] right-parenthesis[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[1,50]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,49] name="background" name[2,12] value[13,49]
      value: Function[13,49] name="linear-gradient" name[13,28]
        value[0]: Ident[29,31] value="to"
        value[1]: Whitespace[31,32] value=" "
        value[2]: Ident[32,38] value="bottom"
        value[3]: Comma[38,39] value=","
        value[4]: Hash[39,43] value="fff" id name[40,43]
        value[5]: Comma[43,44] value=","
        value[6]: Hash[44,48] value="000" name[45,48]
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(to bottom, #fff, #000);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(#fff,#000)}
```

## prints {"mode":"copy"}: code

```
a{background:linear-gradient(to bottom,#fff,#000)}
```
