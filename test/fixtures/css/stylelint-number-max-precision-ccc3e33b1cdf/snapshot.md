## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] function[17,22|17,21] number[22,28]number whitespace[28,29] delim[29,30] whitespace[30,31] number[31,37]number right-parenthesis[37,38] whitespace[38,39] number[39,45]number whitespace[45,46] number[46,52]number right-parenthesis[52,53] semicolon[53,54] whitespace[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[2,56]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,53] name="color" name[4,9] value[11,53]
      value: Function[11,53] name="oklch" name[11,16]
        value[0]: Function[17,38] name="calc" name[17,21]
          value[0]: Number[22,28] value=0.1234 value[22,28]
          value[1]: Whitespace[28,29] value=" "
          value[2]: Delim[29,30] value="+"
          value[3]: Whitespace[30,31] value=" "
          value[4]: Number[31,37] value=1.0001 value[31,37]
        value[1]: Whitespace[38,39] value=" "
        value[2]: Number[39,45] value=0.1234 value[39,45]
        value[3]: Whitespace[45,46] value=" "
        value[4]: Number[46,52] value=0.1234 value[46,52]
```

## prints {"mode":"beautify"}: code

```
a {
  color: oklch(calc(0.1234 + 1.0001) 0.1234 0.1234);
}

```

## prints {"mode":"minify"}: code

```
a{color:oklch(1.1235 .1234 .1234)}
```

## prints {"mode":"copy"}: code

```
a { color: oklch(calc(0.1234 + 1.0001) 0.1234 0.1234); }
```
