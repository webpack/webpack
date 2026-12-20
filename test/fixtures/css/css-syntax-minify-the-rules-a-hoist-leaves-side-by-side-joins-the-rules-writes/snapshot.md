## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] colon[3,4] ident[4,9] left-curly-bracket[9,10] ident[10,13] colon[13,14] number[14,15]integer right-curly-bracket[15,16] delim[16,17] delim[17,18] ident[18,21] left-curly-bracket[21,22] ident[22,25] colon[25,26] number[26,27]integer right-curly-bracket[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    rules[0]: QualifiedRule[2,16] block[9,16]
      prelude[0]: Delim[2,3] value="&"
      prelude[1]: Colon[3,4] value=":"
      prelude[2]: Ident[4,9] value="hover"
      declarations: Declaration[10,15] name="top" name[10,13] value[14,15]
        value: Number[14,15] value=0 integer value[14,15]
    rules[1]: QualifiedRule[16,28] block[21,28]
      prelude[0]: Delim[16,17] value="&"
      prelude[1]: Delim[17,18] value="."
      prelude[2]: Ident[18,21] value="mix"
      declarations: Declaration[22,27] name="top" name[22,25] value[26,27]
        value: Number[26,27] value=0 integer value[26,27]
```

## prints {"mode":"beautify"}: code

```
a {
  &:hover {
    top: 0;
  }
  &.mix {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
a{&:hover{top:0}&.mix{top:0}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a.mix,a:hover{top:0}
```

## prints {"mode":"copy"}: code

```
a{&:hover{top:0}&.mix{top:0}}
```
