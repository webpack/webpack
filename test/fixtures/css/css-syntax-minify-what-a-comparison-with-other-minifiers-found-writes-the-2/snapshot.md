## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] dimension[12,15|12,14|14,15]number whitespace[15,16] function[16,29|16,28] number[29,32]number comma[32,33] number[33,34]integer comma[34,35] number[35,38]number comma[38,39] number[39,40]integer right-parenthesis[40,41] ident[41,49] whitespace[49,50] ident[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[1,52]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,51] name="animation" name[2,11] value[12,51]
      value[0]: Dimension[12,15] name="s" value=0.2 name[14,15] value[12,14]
      value[1]: Whitespace[15,16] value=" "
      value[2]: Function[16,41] name="cubic-bezier" name[16,28]
        value[0]: Number[29,32] value=0.38 value[29,32]
        value[1]: Comma[32,33] value=","
        value[2]: Number[33,34] value=0 integer value[33,34]
        value[3]: Comma[34,35] value=","
        value[4]: Number[35,38] value=0.24 value[35,38]
        value[5]: Comma[38,39] value=","
        value[6]: Number[39,40] value=1 integer value[39,40]
      value[3]: Ident[41,49] value="forwards"
      value[4]: Whitespace[49,50] value=" "
      value[5]: Ident[50,51] value="x"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: 0.2s cubic-bezier(0.38, 0, 0.24, 1)forwards x;
}

```

## prints {"mode":"minify"}: code

```
a{animation:.2s cubic-bezier(.38,0,.24,1)forwards x}
```

## prints {"mode":"copy"}: code

```
a{animation:.2s cubic-bezier(.38,0,.24,1)forwards x}
```
