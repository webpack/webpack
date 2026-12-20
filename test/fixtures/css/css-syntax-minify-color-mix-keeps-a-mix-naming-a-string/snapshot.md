## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,25] comma[25,26] string[26,29|27,28] comma[29,30] ident[30,33] right-parenthesis[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,34] name="color" name[2,7] value[8,34]
      value: Function[8,34] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,25] value="srgb"
        value[3]: Comma[25,26] value=","
        value[4]: String[26,29] value="s" value[27,28]
        value[5]: Comma[29,30] value=","
        value[6]: Ident[30,33] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in srgb, "s", red);
}

```

## prints {"mode":"minify"}: code

```
a{color:color-mix(in srgb,"s",red)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in srgb,"s",red)}
```
