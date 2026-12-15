## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] dimension[7,12|7,10|10,12]number delim[12,13] number[13,16]number whitespace[16,17] ident[17,27] comma[27,28] ident[28,33] whitespace[33,34] ident[34,37] whitespace[37,38] ident[38,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[1,44]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,43] name="font" name[2,6] value[7,43]
      value[0]: Dimension[7,12] name="em" value=1.2 name[10,12] value[7,10]
      value[1]: Delim[12,13] value="/"
      value[2]: Number[13,16] value=1.2 value[13,16]
      value[3]: Whitespace[16,17] value=" "
      value[4]: Ident[17,27] value="KaTeX_Main"
      value[5]: Comma[27,28] value=","
      value[6]: Ident[28,33] value="Times"
      value[7]: Whitespace[33,34] value=" "
      value[8]: Ident[34,37] value="New"
      value[9]: Whitespace[37,38] value=" "
      value[10]: Ident[38,43] value="Roman"
```

## prints {"mode":"beautify"}: code

```
a {
  font:
    1.2em/1.2 KaTeX_Main,
    Times New Roman;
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
a{font:1.2em/1.2 KaTeX_Main,Times New Roman}
```
