## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,16] colon[16,17] whitespace[17,18] ident[18,33] whitespace[33,34] delim[34,35] whitespace[35,36] ident[36,52] semicolon[52,53] whitespace[53,55] ident[55,63] colon[63,64] whitespace[64,65] ident[65,79] whitespace[79,80] delim[80,81] whitespace[81,82] ident[82,99] semicolon[99,100] whitespace[100,101] right-curly-bracket[101,102] end=102
```

## parses: tree

```
Stylesheet[0,102]
  rules: QualifiedRule[0,102] block[2,102]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[5,52] name="grid-column" name[5,16] value[18,52]
      value[0]: Ident[18,33] value="line-outer-left"
      value[1]: Whitespace[33,34] value=" "
      value[2]: Delim[34,35] value="/"
      value[3]: Whitespace[35,36] value=" "
      value[4]: Ident[36,52] value="line-outer-right"
    declarations[1]: Declaration[55,99] name="grid-row" name[55,63] value[65,99]
      value[0]: Ident[65,79] value="line-inner-top"
      value[1]: Whitespace[79,80] value=" "
      value[2]: Delim[80,81] value="/"
      value[3]: Whitespace[81,82] value=" "
      value[4]: Ident[82,99] value="line-inner-bottom"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-column: line-outer-left / line-outer-right;
  grid-row: line-inner-top / line-inner-bottom;
}

```

## prints {"mode":"minify"}: code

```
a{grid-area:line-inner-top/line-outer-left/line-inner-bottom/line-outer-right}
```

## prints {"mode":"copy"}: code

```
a {
	grid-column: line-outer-left / line-outer-right;
	grid-row: line-inner-top / line-inner-bottom;
}
```
