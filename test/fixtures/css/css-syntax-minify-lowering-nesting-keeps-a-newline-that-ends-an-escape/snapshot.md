## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] delim[5,6] left-square-bracket[6,7] ident[7,12] delim[12,13] string[13,22|14,21] right-square-bracket[22,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,26] ident[26,31] colon[31,32] whitespace[32,33] ident[33,36] whitespace[36,37] right-curly-bracket[37,38] whitespace[38,39] right-curly-bracket[39,40] whitespace[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,40] block[3,40]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    rules: QualifiedRule[5,38] block[24,38]
      prelude[0]: Delim[5,6] value="&"
      prelude[1]: SimpleBlock[6,23] value="["
        value[0]: Ident[7,12] value="title"
        value[1]: Delim[12,13] value="="
        value[2]: String[13,22] value="a ab" value[14,21]
      prelude[2]: Whitespace[23,24] value=" "
      declarations: Declaration[26,37] name="color" name[26,31] value[33,36]
        value: Ident[33,36] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  &[title="a \61
b"] {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
.a{&[title="a \61
b"]{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
.a[title="a \61
b"]{color:red}
```

## prints {"mode":"copy"}: code

```
.a { &[title="a \61
b"] { color: red } }

```
