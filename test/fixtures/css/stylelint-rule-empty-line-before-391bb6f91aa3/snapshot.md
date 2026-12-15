## tokenizes: tokens

```
length 615, sha256 3d74ed68ed79f802
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,11] colon[11,12] whitespace[12,13] ident[13,17] semicolon[17,18] whitespace[18,21] ident[21,22] whitespace[22,23] left-curly-
…
cket[46,47] whitespace[47,49] ident[49,54] colon[54,55] whitespace[55,56] ident[56,60] semicolon[60,61] whitespace[61,64] right-curly-bracket[64,65] whitespace[65,67] right-curly-bracket[67,68] end=68
```

## parses: tree

```
length 753, sha256 bcd4d5b686aed9cd
Stylesheet[0,68]
  rules: QualifiedRule[0,68] block[2,68]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[6,17] name="color" name[6,11] val
…
  prelude[0]: Ident[44,45] value="c"
      prelude[1]: Whitespace[45,46] value=" "
      declarations: Declaration[49,60] name="color" name[49,54] value[56,60]
        value: Ident[56,60] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  color: pink;
  b {
    color: red;
  }
  c {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
a{color:pink;b{color:red}c{color:blue}}
```

## prints {"mode":"copy"}: code

```
"a {\r\n color: pink;\r\n b {\r\ncolor: red; \r\n}\r\n c {\r\ncolor: blue; \r\n}\r\n}"
```
