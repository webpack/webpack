## tokenizes: tokens

```
whitespace[0,2] ident[2,5] whitespace[5,6] left-curly-bracket[6,7] ident[7,14] colon[14,15] whitespace[15,16] string[16,30|17,29] semicolon[30,31] whitespace[31,34] ident[34,41] colon[41,42] string[42,56|43,55] semicolon[56,57] whitespace[57,58] right-curly-bracket[58,59] whitespace[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: QualifiedRule[2,59] block[6,59]
    prelude[0]: Ident[2,5] value="div"
    prelude[1]: Whitespace[5,6] value=" "
    declarations[0]: Declaration[7,30] name="content" name[7,14] value[16,30]
      value: String[16,30] value="  test 1/2  " value[17,29]
    declarations[1]: Declaration[34,56] name="content" name[34,41] value[42,56]
      value: String[42,56] value="  test   1+2" value[43,55]
```

## prints {"mode":"beautify"}: code

```
div {
  content: "  test 1/2  ";
  content: "  test   1+2";
}

```

## prints {"mode":"minify"}: code

```
div{content:"  test 1/2  ";content:"  test   1+2"}
```

## prints {"mode":"copy"}: code

```
  div {content: "  test 1/2  ";   content:'  test   1+2';
}

```
