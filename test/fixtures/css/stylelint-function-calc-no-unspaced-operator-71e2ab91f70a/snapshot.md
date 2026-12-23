## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] dimension[13,17|13,15|15,17]integer whitespace[17,18] function[18,23|18,22] left-square-bracket[23,24] dimension[24,28|24,26|26,28]integer dimension[28,32|28,30|30,32]integer right-square-bracket[32,33] right-parenthesis[33,34] semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,34] name="padding" name[4,11] value[13,34]
      value[0]: Dimension[13,17] name="px" value=10 integer name[15,17] value[13,15]
      value[1]: Whitespace[17,18] value=" "
      value[2]: Function[18,34] name="calc" name[18,22]
        value: SimpleBlock[23,33] value="["
          value[0]: Dimension[24,28] name="px" value=10 integer name[26,28] value[24,26]
          value[1]: Dimension[28,32] name="px" value=5 integer name[30,32] value[28,30]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: 10px calc([10px +5px]);
}

```

## prints {"mode":"minify"}: code

```
a{padding:10px calc([10px 5px])}
```

## prints {"mode":"copy"}: code

```
a { padding: 10px calc([10px+5px]); }
```
