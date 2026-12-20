## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] ident[17,22] whitespace[22,23] comment[23,32|25,30|23,25]/* whitespace[32,33] ident[33,37] comma[37,38] whitespace[38,39] ident[39,44] semicolon[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[2,47]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,44] name="font-family" name[4,15] value[17,44]
      value[0]: Ident[17,22] value="Comic"
      value[1]: Whitespace[22,23] value=" "
      value[2]: Whitespace[32,33] value=" "
      value[3]: Ident[33,37] value="Sans"
      value[4]: Comma[37,38] value=","
      value[5]: Whitespace[38,39] value=" "
      value[6]: Ident[39,44] value="serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family:
    Comic /* foo */ Sans,
    serif;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:Comic Sans,serif}
```

## prints {"mode":"copy"}: code

```
a { font-family: Comic /* foo */ Sans, serif; }
```
