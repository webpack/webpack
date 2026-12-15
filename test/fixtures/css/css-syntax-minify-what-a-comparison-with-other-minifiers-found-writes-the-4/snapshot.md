## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] dimension[12,15|12,14|14,15]number whitespace[15,16] function[16,22|16,21] number[22,23]integer right-parenthesis[23,24] ident[24,32] whitespace[32,33] ident[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,34] name="animation" name[2,11] value[12,34]
      value[0]: Dimension[12,15] name="s" value=0.2 name[14,15] value[12,14]
      value[1]: Whitespace[15,16] value=" "
      value[2]: Function[16,24] name="steps" name[16,21]
        value: Number[22,23] value=2 integer value[22,23]
      value[3]: Ident[24,32] value="forwards"
      value[4]: Whitespace[32,33] value=" "
      value[5]: Ident[33,34] value="x"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: 0.2s steps(2)forwards x;
}

```

## prints {"mode":"minify"}: code

```
a{animation:.2s steps(2)forwards x}
```

## prints {"mode":"copy"}: code

```
a{animation:.2s steps(2)forwards x}
```
