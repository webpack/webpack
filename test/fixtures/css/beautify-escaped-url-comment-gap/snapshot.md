## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,16] colon[16,17] whitespace[17,18] ident[18,27] whitespace[27,28] url[28,61|32,60] whitespace[61,66] comment[66,79|68,77|66,68]/* whitespace[79,80] ident[80,84] whitespace[84,85] ident[85,88] semicolon[88,89] whitespace[89,90] right-curly-bracket[90,91] whitespace[91,92] end=92
```

## parses: tree

```
Stylesheet[0,92]
  rules: QualifiedRule[0,91] block[2,91]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[6,88] name="background" name[6,16] value[18,88]
      value[0]: Ident[18,27] value="no-repeat"
      value[1]: Whitespace[27,28] value=" "
      value[2]: Url[28,61] value="https://example.com/)).jpg" value[32,60]
      value[3]: Whitespace[61,66] value="\n    "
      value[4]: Whitespace[79,80] value=" "
      value[5]: Ident[80,84] value="left"
      value[6]: Whitespace[84,85] value=" "
      value[7]: Ident[85,88] value="top"
```

## prints {"mode":"beautify"}: code

```
a {
  background: no-repeat url(https://example.com/\)\).jpg) /* removed */ left top;
}

```

## prints {"mode":"minify"}: code

```
a{background:no-repeat url(https://example.com/\)\).jpg)}
```

## prints {"mode":"copy"}: code

```
a {
  background: no-repeat url(https://example.com/\)\).jpg)
    /* removed */ left top;
}

```

## prints {"mode":"beautify","transforms":{"comments":false}}: code

```
a {
  background: no-repeat url(https://example.com/\)\).jpg) left top;
}

```
