## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] dimension[12,15|12,14|14,15]number whitespace[15,16] function[16,22|16,21] number[22,23]integer right-parenthesis[23,24] whitespace[24,25] ident[25,31] whitespace[31,32] ident[32,40] whitespace[40,41] ident[41,48] whitespace[48,49] ident[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[1,51]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,50] name="animation" name[2,11] value[12,50]
      value[0]: Dimension[12,15] name="s" value=0.2 name[14,15] value[12,14]
      value[1]: Whitespace[15,16] value=" "
      value[2]: Function[16,24] name="steps" name[16,21]
        value: Number[22,23] value=2 integer value[22,23]
      value[3]: Whitespace[24,25] value=" "
      value[4]: Ident[25,31] value="normal"
      value[5]: Whitespace[31,32] value=" "
      value[6]: Ident[32,40] value="forwards"
      value[7]: Whitespace[40,41] value=" "
      value[8]: Ident[41,48] value="running"
      value[9]: Whitespace[48,49] value=" "
      value[10]: Ident[49,50] value="x"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: 0.2s steps(2) normal forwards running x;
}

```

## prints {"mode":"minify"}: code

```
a{animation:.2s steps(2)forwards x}
```

## prints {"mode":"copy"}: code

```
a{animation:.2s steps(2) normal forwards running x}
```
