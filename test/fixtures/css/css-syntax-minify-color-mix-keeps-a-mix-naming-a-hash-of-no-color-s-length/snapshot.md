## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,25] comma[25,26] hash[26,32|27,32] comma[32,33] ident[33,36] right-parenthesis[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[1,38]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,37] name="color" name[2,7] value[8,37]
      value: Function[8,37] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,25] value="srgb"
        value[3]: Comma[25,26] value=","
        value[4]: Hash[26,32] value="12345" name[27,32]
        value[5]: Comma[32,33] value=","
        value[6]: Ident[33,36] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in srgb, #12345, red);
}

```

## prints {"mode":"minify"}: code

```
a{color:color-mix(in srgb,#12345,red)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in srgb,#12345,red)}
```
