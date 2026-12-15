## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] comment[5,18|7,16|5,7]/* whitespace[18,20] ident[20,34] colon[34,35] whitespace[35,36] ident[36,41] semicolon[41,42] whitespace[42,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[20,41] name="n--custom-prop" name[20,34] value[36,41]
      value: Ident[36,41] value="value"
```

## prints {"mode":"beautify"}: code

```
a {
  /* comment */
  n--custom-prop: value;
}

```

## prints {"mode":"minify"}: code

```
a{n--custom-prop:value}
```

## prints {"mode":"copy"}: code

```
"a {\r\n/* comment */\r\nn--custom-prop: value;\r\n}"
```
