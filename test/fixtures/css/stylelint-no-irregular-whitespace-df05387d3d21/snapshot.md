## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] string[10,16|11,15] whitespace[16,17] dimension[17,20|17,18|18,20]integer whitespace[20,21] comment[21,35|23,33|21,23]/* whitespace[35,36] string[36,41|37,40] whitespace[41,42] dimension[42,45|42,43|43,45]integer semicolon[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[2,48]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,45] name="grid" name[4,8] value[10,45]
      value[0]: String[10,16] value="foo " value[11,15]
      value[1]: Whitespace[16,17] value=" "
      value[2]: Dimension[17,20] name="fr" value=1 integer name[18,20] value[17,18]
      value[3]: Whitespace[20,21] value=" "
      value[4]: Whitespace[35,36] value=" "
      value[5]: String[36,41] value="bar" value[37,40]
      value[6]: Whitespace[41,42] value=" "
      value[7]: Dimension[42,45] name="fr" value=1 integer name[43,45] value[42,43]
```

## prints {"mode":"beautify"}: code

```
a {
  grid: "foo " 1fr /*  comment */ "bar" 1fr;
}

```

## prints {"mode":"minify"}: code

```
a{grid:"foo "1fr"bar"1fr}
```

## prints {"mode":"copy"}: code

```
a { grid: "foo " 1fr /*  comment */ "bar" 1fr; }
```
