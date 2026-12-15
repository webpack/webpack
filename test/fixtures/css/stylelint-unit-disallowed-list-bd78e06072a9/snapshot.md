## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,17] colon[17,18] whitespace[18,19] ident[19,20] number[20,25]integer dimension[25,30|25,29|29,30]integer semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="unicode-range" name[4,17] value[19,30]
      value[0]: Ident[19,20] value="U"
      value[1]: Number[20,25] value=100 integer value[20,25]
      value[2]: Dimension[25,30] name="F" value=-24 integer name[29,30] value[25,29]
```

## prints {"mode":"beautify"}: code

```
a {
  unicode-range: U+0100-024F;
}

```

## prints {"mode":"minify"}: code

```
a{unicode-range:U+100-24F}
```

## prints {"mode":"copy"}: code

```
a { unicode-range: U+0100-024F; }
```
