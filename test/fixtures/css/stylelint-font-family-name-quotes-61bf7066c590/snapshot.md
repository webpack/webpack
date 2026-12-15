## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] string[17,24|18,23] whitespace[24,25] comment[25,34|27,32|25,27]/* comma[34,35] whitespace[35,36] string[36,43|37,42] semicolon[43,44] whitespace[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[2,46]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,43] name="font-family" name[4,15] value[17,43]
      value[0]: String[17,24] value="Arial" value[18,23]
      value[1]: Whitespace[24,25] value=" "
      value[2]: Comma[34,35] value=","
      value[3]: Whitespace[35,36] value=" "
      value[4]: String[36,43] value="serif" value[37,42]
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: "Arial" /* foo */, "serif";
}

```

## prints {"mode":"minify"}: code

```
a{font-family:Arial,"serif"}
```

## prints {"mode":"copy"}: code

```
a { font-family: "Arial" /* foo */, "serif"; }
```
