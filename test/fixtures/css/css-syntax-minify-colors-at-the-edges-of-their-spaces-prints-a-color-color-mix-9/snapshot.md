## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,25] comma[25,26] ident[26,29] whitespace[29,30] percentage[30,33|30,32]integer comma[33,34] ident[34,38] whitespace[38,39] percentage[39,42|39,41]integer right-parenthesis[42,43] right-curly-bracket[43,44] end=44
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
        value[2]: Ident[21,25] value="srgb"
        value[3]: Comma[25,26] value=","
        value[4]: Ident[26,29] value="red"
        value[5]: Whitespace[29,30] value=" "
        value[6]: Percentage[30,33] value=30 integer value[30,32]
        value[7]: Comma[33,34] value=","
        value[8]: Ident[34,38] value="blue"
        value[9]: Whitespace[38,39] value=" "
        value[10]: Percentage[39,42] value=30 integer value[39,41]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in srgb, red 30%, blue 30%);
}

```

## prints {"mode":"minify"}: code

```
a{color:color(srgb .5 0 .5/.6)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in srgb,red 30%,blue 30%)}
```
