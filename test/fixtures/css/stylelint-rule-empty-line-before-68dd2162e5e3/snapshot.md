## tokenizes: tokens

```
length 579, sha256 79a5d301c259671f
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,10] colon[10,11] whitespace[11,12] ident[12,16] semicolon[16,17] whitespace[17,23] ident[23,24] whitespace[24,25] left-curly-
…
44] left-curly-bracket[44,45] ident[45,50] colon[50,51] whitespace[51,52] ident[52,56] semicolon[56,57] whitespace[57,58] right-curly-bracket[58,59] whitespace[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
length 753, sha256 c2745c5c93f9e533
Stylesheet[0,61]
  rules: QualifiedRule[0,61] block[2,61]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,16] name="color" name[5,10] val
…
  prelude[0]: Ident[42,43] value="c"
      prelude[1]: Whitespace[43,44] value=" "
      declarations: Declaration[45,56] name="color" name[45,50] value[52,56]
        value: Ident[52,56] value="blue"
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
"a {\n color: pink; \r\n\r\n b {color: red; } \n c {color: blue; }\n}"
```
