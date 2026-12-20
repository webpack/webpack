## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,21|15,20] dimension[21,26|21,23|23,26]integer right-parenthesis[26,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="transform" name[4,13] value[15,27]
      value: Function[15,27] name="stewX" name[15,20]
        value: Dimension[21,26] name="deg" value=10 integer name[23,26] value[21,23]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: stewx(10deg);
}

```

## prints {"mode":"minify"}: code

```
a{transform:stewx(10deg)}
```

## prints {"mode":"copy"}: code

```
a { transform: stewX(10deg); }
```
