## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] dimension[7,12|7,10|10,12]number whitespace[12,13] ident[13,23] comma[23,24] ident[24,29] whitespace[29,30] ident[30,33] whitespace[33,34] ident[34,39] semicolon[39,40] ident[40,51] colon[51,52] number[52,55]number right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[1,56]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,39] name="font" name[2,6] value[7,39]
      value[0]: Dimension[7,12] name="em" value=1.2 name[10,12] value[7,10]
      value[1]: Whitespace[12,13] value=" "
      value[2]: Ident[13,23] value="KaTeX_Main"
      value[3]: Comma[23,24] value=","
      value[4]: Ident[24,29] value="Times"
      value[5]: Whitespace[29,30] value=" "
      value[6]: Ident[30,33] value="New"
      value[7]: Whitespace[33,34] value=" "
      value[8]: Ident[34,39] value="Roman"
    declarations[1]: Declaration[40,55] name="line-height" name[40,51] value[52,55]
      value: Number[52,55] value=1.2 value[52,55]
```

## prints {"mode":"beautify"}: code

```
a {
  font:
    1.2em KaTeX_Main,
    Times New Roman;
  line-height: 1.2;
}

```

## prints {"mode":"minify"}: code

```
a{font:1.2em/1.2 KaTeX_Main,Times New Roman}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{font:1.2em/1.2 KaTeX_Main,Times New Roman}
```

## prints {"mode":"copy"}: code

```
a{font:1.2em KaTeX_Main,Times New Roman;line-height:1.2}
```
