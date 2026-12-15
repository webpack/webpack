## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,17] colon[17,18] whitespace[18,19] function[19,24|19,23] dimension[24,28|24,26|26,28]integer right-parenthesis[28,29] function[29,34|29,33] dimension[34,38|34,36|36,38]integer right-parenthesis[38,39] semicolon[39,40] whitespace[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[2,42]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,39] name="margin-inline" name[4,17] value[19,39]
      value[0]: Function[19,29] name="calc" name[19,23]
        value: Dimension[24,28] name="px" value=10 integer name[26,28] value[24,26]
      value[1]: Function[29,39] name="calc" name[29,33]
        value: Dimension[34,38] name="px" value=20 integer name[36,38] value[34,36]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-inline: calc(10px) calc(20px);
}

```

## prints {"mode":"minify"}: code

```
a{margin-inline:10px 20px}
```

## prints {"mode":"copy"}: code

```
a { margin-inline: calc(10px)calc(20px); }
```
