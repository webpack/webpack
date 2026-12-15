## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] ident[14,18] whitespace[18,19] number[19,23]number whitespace[23,24] number[24,28]number whitespace[28,29] number[29,31]number right-parenthesis[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="color" name[2,7] value[8,32]
      value: Function[8,32] name="color" name[8,13]
        value[0]: Ident[14,18] value="srgb"
        value[1]: Whitespace[18,19] value=" "
        value[2]: Number[19,23] value=0.333 value[19,23]
        value[3]: Whitespace[23,24] value=" "
        value[4]: Number[24,28] value=0.666 value[24,28]
        value[5]: Whitespace[28,29] value=" "
        value[6]: Number[29,31] value=0.1 value[29,31]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color(srgb 0.333 0.666 0.1);
}

```

## prints {"mode":"minify"}: code

```
a{color:color(srgb .333 .666 .1)}
```

## prints {"mode":"copy"}: code

```
a{color:color(srgb .333 .666 .1)}
```
