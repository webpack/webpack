## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] ident[17,22] comment[22,31|24,29|22,24]/* ident[31,35] comma[35,36] whitespace[36,37] ident[37,42] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,42] name="font-family" name[4,15] value[17,42]
      value[0]: Ident[17,22] value="Comic"
      value[1]: Ident[31,35] value="Sans"
      value[2]: Comma[35,36] value=","
      value[3]: Whitespace[36,37] value=" "
      value[4]: Ident[37,42] value="serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family:
    Comic/* foo */Sans,
    serif;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:Comic Sans,serif}
```

## prints {"mode":"copy"}: code

```
a { font-family: Comic/* foo */Sans, serif; }
```
