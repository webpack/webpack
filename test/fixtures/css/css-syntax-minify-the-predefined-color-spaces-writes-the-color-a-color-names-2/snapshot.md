## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] ident[14,18] whitespace[18,19] percentage[19,23|19,22]integer whitespace[23,24] percentage[24,26|24,25]integer whitespace[26,27] percentage[27,29|27,28]integer right-parenthesis[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,30] name="color" name[2,7] value[8,30]
      value: Function[8,30] name="color" name[8,13]
        value[0]: Ident[14,18] value="srgb"
        value[1]: Whitespace[18,19] value=" "
        value[2]: Percentage[19,23] value=100 integer value[19,22]
        value[3]: Whitespace[23,24] value=" "
        value[4]: Percentage[24,26] value=0 integer value[24,25]
        value[5]: Whitespace[26,27] value=" "
        value[6]: Percentage[27,29] value=0 integer value[27,28]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color(srgb 100% 0% 0%);
}

```

## prints {"mode":"minify"}: code

```
a{color:red}
```

## prints {"mode":"copy"}: code

```
a{color:color(srgb 100% 0% 0%)}
```
