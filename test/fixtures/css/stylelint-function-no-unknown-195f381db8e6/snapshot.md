## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,29] colon[29,30] whitespace[30,31] function[31,38|31,37] number[38,39]integer comma[39,40] whitespace[40,41] number[41,45]number comma[45,46] whitespace[46,47] number[47,48]integer right-parenthesis[48,49] semicolon[49,50] whitespace[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[2,52]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,49] name="animation-timing-function" name[4,29] value[31,49]
      value: Function[31,49] name="linear" name[31,37]
        value[0]: Number[38,39] value=0 integer value[38,39]
        value[1]: Comma[39,40] value=","
        value[2]: Whitespace[40,41] value=" "
        value[3]: Number[41,45] value=0.25 value[41,45]
        value[4]: Comma[45,46] value=","
        value[5]: Whitespace[46,47] value=" "
        value[6]: Number[47,48] value=1 integer value[47,48]
```

## prints {"mode":"beautify"}: code

```
a {
  animation-timing-function: linear(0, 0.25, 1);
}

```

## prints {"mode":"minify"}: code

```
a{animation-timing-function:linear(0,.25,1)}
```

## prints {"mode":"copy"}: code

```
a { animation-timing-function: linear(0, 0.25, 1); }
```
