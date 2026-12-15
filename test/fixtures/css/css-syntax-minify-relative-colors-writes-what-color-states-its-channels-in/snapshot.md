## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] ident[14,18] whitespace[18,19] hash[19,26|20,26] whitespace[26,27] ident[27,31] whitespace[31,32] ident[32,33] whitespace[33,34] ident[34,35] whitespace[35,36] ident[36,37] right-parenthesis[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,38] name="color" name[2,7] value[8,38]
      value: Function[8,38] name="color" name[8,13]
        value[0]: Ident[14,18] value="from"
        value[1]: Whitespace[18,19] value=" "
        value[2]: Hash[19,26] value="808080" name[20,26]
        value[3]: Whitespace[26,27] value=" "
        value[4]: Ident[27,31] value="srgb"
        value[5]: Whitespace[31,32] value=" "
        value[6]: Ident[32,33] value="r"
        value[7]: Whitespace[33,34] value=" "
        value[8]: Ident[34,35] value="g"
        value[9]: Whitespace[35,36] value=" "
        value[10]: Ident[36,37] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  color: color(from #808080 srgb r g b);
}

```

## prints {"mode":"minify"}: code

```
a{color:gray}
```

## prints {"mode":"copy"}: code

```
a{color:color(from #808080 srgb r g b)}
```
