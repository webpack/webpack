## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,25] comma[25,26] ident[26,29] right-parenthesis[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,30] name="color" name[2,7] value[8,30]
      value: Function[8,30] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,25] value="srgb"
        value[3]: Comma[25,26] value=","
        value[4]: Ident[26,29] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in srgb, red);
}

```

## prints {"mode":"minify"}: code

```
a{color:color-mix(in srgb,red)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in srgb,red)}
```
