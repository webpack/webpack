## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,25] comma[25,26] ident[26,29] whitespace[29,30] percentage[30,32|30,31]integer comma[32,33] ident[33,37] whitespace[37,38] percentage[38,40|38,39]integer right-parenthesis[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[1,42]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,41] name="color" name[2,7] value[8,41]
      value: Function[8,41] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,25] value="srgb"
        value[3]: Comma[25,26] value=","
        value[4]: Ident[26,29] value="red"
        value[5]: Whitespace[29,30] value=" "
        value[6]: Percentage[30,32] value=0 integer value[30,31]
        value[7]: Comma[32,33] value=","
        value[8]: Ident[33,37] value="blue"
        value[9]: Whitespace[37,38] value=" "
        value[10]: Percentage[38,40] value=0 integer value[38,39]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in srgb, red 0%, blue 0%);
}

```

## prints {"mode":"minify"}: code

```
a{color:color-mix(in srgb,red 0%,blue 0%)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in srgb,red 0%,blue 0%)}
```
