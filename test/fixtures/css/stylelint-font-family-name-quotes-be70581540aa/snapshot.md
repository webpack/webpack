## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] string[17,24|18,23] whitespace[24,25] comment[25,34|27,32|25,27]/* whitespace[34,35] ident[35,39] comma[39,40] whitespace[40,41] ident[41,46] semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[2,49]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,46] name="font-family" name[4,15] value[17,46]
      value[0]: String[17,24] value="Comic" value[18,23]
      value[1]: Whitespace[24,25] value=" "
      value[2]: Whitespace[34,35] value=" "
      value[3]: Ident[35,39] value="Sans"
      value[4]: Comma[39,40] value=","
      value[5]: Whitespace[40,41] value=" "
      value[6]: Ident[41,46] value="serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family:
    "Comic" /* foo */ Sans,
    serif;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:"Comic"Sans,serif}
```

## prints {"mode":"copy"}: code

```
a { font-family: "Comic" /* foo */ Sans, serif; }
```
