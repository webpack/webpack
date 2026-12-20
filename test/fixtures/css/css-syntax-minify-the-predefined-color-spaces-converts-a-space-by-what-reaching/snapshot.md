## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] ident[14,18] whitespace[18,19] number[19,21]number whitespace[21,22] number[22,24]number whitespace[24,25] number[25,27]number right-parenthesis[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="color" name[2,7] value[8,28]
      value: Function[8,28] name="color" name[8,13]
        value[0]: Ident[14,18] value="srgb"
        value[1]: Whitespace[18,19] value=" "
        value[2]: Number[19,21] value=0.2 value[19,21]
        value[3]: Whitespace[21,22] value=" "
        value[4]: Number[22,24] value=0.4 value[22,24]
        value[5]: Whitespace[24,25] value=" "
        value[6]: Number[25,27] value=0.6 value[25,27]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color(srgb 0.2 0.4 0.6);
}

```

## prints {"mode":"minify"}: code

```
a{color:#369}
```

## prints {"mode":"copy"}: code

```
a{color:color(srgb .2 .4 .6)}
```
