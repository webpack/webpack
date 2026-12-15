## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,25] comma[25,26] ident[26,33] comma[33,34] ident[34,37] right-parenthesis[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,38] name="color" name[2,7] value[8,38]
      value: Function[8,38] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,25] value="srgb"
        value[3]: Comma[25,26] value=","
        value[4]: Ident[26,33] value="nothing"
        value[5]: Comma[33,34] value=","
        value[6]: Ident[34,37] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in srgb, nothing, red);
}

```

## prints {"mode":"minify"}: code

```
a{color:color-mix(in srgb,nothing,red)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in srgb,nothing,red)}
```
