## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] comment[6,26|8,24|6,8]/* whitespace[26,32] ident[32,38] colon[38,39] whitespace[39,40] dimension[40,43|40,41|41,43]integer semicolon[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[32,43] name="bottom" name[32,38] value[40,43]
      value: Dimension[40,43] name="px" value=5 integer name[41,43] value[40,41]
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
"a {\r\n /* I am a comment */ \r\n\r\n bottom: 5px;}"
```
