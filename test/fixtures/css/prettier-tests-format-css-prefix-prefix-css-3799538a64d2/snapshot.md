## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,8] ident[8,19] colon[19,20] whitespace[20,21] delim[21,22] at-keyword[22,33|23,33] semicolon[33,34] whitespace[34,37] ident[37,46] colon[46,47] whitespace[47,48] function[48,59|48,58] delim[59,60] at-keyword[60,67|61,67] right-parenthesis[67,68] semicolon[68,69] whitespace[69,70] right-curly-bracket[70,71] whitespace[71,72] end=72
```

## parses: tree

```
Stylesheet[0,72]
  rules: QualifiedRule[0,71] block[4,71]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,4] value=" "
    declarations[0]: Declaration[8,33] name="margin-left" name[8,19] value[21,33]
      value[0]: Delim[21,22] value="-"
      value[1]: AtKeyword[22,33] value="leftMargin" name[23,33]
    declarations[1]: Declaration[37,68] name="transform" name[37,46] value[48,68]
      value: Function[48,68] name="translateY" name[48,58]
        value[0]: Delim[59,60] value="-"
        value[1]: AtKeyword[60,67] value="offset" name[61,67]
```

## prints {"mode":"beautify"}: code

```
div {
  margin-left: -@leftMargin;
  transform: translateY(-@offset);
}
```

## prints {"mode":"minify"}: code

```
div{margin-left:-@leftMargin;transform:translateY(-@offset)}
```

## prints {"mode":"copy"}: code

```
div {
  margin-left: -@leftMargin;
  transform: translateY(-@offset);
}

```
