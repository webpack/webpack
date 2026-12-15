## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] comment[6,26|8,24|6,8]/* whitespace[26,30] ident[30,36] colon[36,37] whitespace[37,38] dimension[38,41|38,39|39,41]integer semicolon[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[2,43]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[30,41] name="bottom" name[30,36] value[38,41]
      value: Dimension[38,41] name="px" value=5 integer name[39,41] value[38,39]
```

## prints {"mode":"beautify"}: code

```
a {
  /* I am a comment */
  bottom: 5px;
}

```

## prints {"mode":"minify"}: code

```
a{bottom:5px}
```

## prints {"mode":"copy"}: code

```
"a {\r\n /* I am a comment */ \r\n bottom: 5px;}"
```
