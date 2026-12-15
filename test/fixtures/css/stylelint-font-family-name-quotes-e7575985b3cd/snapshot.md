## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] string[17,23|18,22] whitespace[23,24] comment[24,33|26,31|24,26]/* comma[33,34] whitespace[34,35] ident[35,40] semicolon[40,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[2,43]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,40] name="font-family" name[4,15] value[17,40]
      value[0]: String[17,23] value="math" value[18,22]
      value[1]: Whitespace[23,24] value=" "
      value[2]: Comma[33,34] value=","
      value[3]: Whitespace[34,35] value=" "
      value[4]: Ident[35,40] value="serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: "math" /* foo */, serif;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:"math",serif}
```

## prints {"mode":"copy"}: code

```
a { font-family: "math" /* foo */, serif; }
```
