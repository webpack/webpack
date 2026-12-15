## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,7] delim[7,8] string[8,13|9,12] right-square-bracket[13,14] left-curly-bracket[14,15] delim[15,16] whitespace[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[14,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,14] value="["
      value[0]: Ident[2,7] value="title"
      value[1]: Delim[7,8] value="="
      value[2]: String[8,13] value="x y" value[9,12]
    rules: QualifiedRule[15,29] block[18,29]
      prelude[0]: Delim[15,16] value="&"
      prelude[1]: Whitespace[16,17] value=" "
      prelude[2]: Ident[17,18] value="b"
      declarations: Declaration[19,28] name="color" name[19,24] value[25,28]
        value: Ident[25,28] value="red"
```

## prints {"mode":"beautify"}: code

```
a[title="x y"] {
  & b {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
a[title="x y"]{& b{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a[title="x y"] b{color:red}
```

## prints {"mode":"copy"}: code

```
a[title="x y"]{& b{color:red}}
```
