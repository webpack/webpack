## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] ident[17,28] comma[28,29] whitespace[29,30] comment[30,39|32,37|30,32]/* whitespace[39,40] ident[40,45] semicolon[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[2,48]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,45] name="will-change" name[4,15] value[17,45]
      value[0]: Ident[17,28] value="margin-left"
      value[1]: Comma[28,29] value=","
      value[2]: Whitespace[29,30] value=" "
      value[3]: Whitespace[39,40] value=" "
      value[4]: Ident[40,45] value="width"
```

## prints {"mode":"beautify"}: code

```
a {
  will-change: margin-left, /* foo */ width;
}

```

## prints {"mode":"minify"}: code

```
a{will-change:margin-left,width}
```

## prints {"mode":"copy"}: code

```
a { will-change: margin-left, /* foo */ width; }
```
