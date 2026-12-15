## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] ident[5,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] dimension[17,21|17,19|19,21]integer semicolon[21,22] ident[22,27] colon[27,28] function[28,33|28,32] function[33,37|33,36] ident[37,40] right-parenthesis[40,41] delim[41,42] number[42,43]integer right-parenthesis[43,44] right-curly-bracket[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[2,46]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,45] block[10,45]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Colon[4,5] value=":"
      prelude[2]: Ident[5,10] value="hover"
      declarations[0]: Declaration[11,21] name="width" name[11,16] value[17,21]
        value: Dimension[17,21] name="px" value=10 integer name[19,21] value[17,19]
      declarations[1]: Declaration[22,44] name="width" name[22,27] value[28,44]
        value: Function[28,44] name="calc" name[28,32]
          value[0]: Function[33,41] name="var" name[33,36]
            value: Ident[37,40] value="--w"
          value[1]: Delim[41,42] value="*"
          value[2]: Number[42,43] value=2 integer value[42,43]
```

## prints {"mode":"beautify"}: code

```
.p {
  &:hover {
    width: 10px;
    width: calc(var(--w) * 2);
  }
}

```

## prints {"mode":"minify"}: code

```
.p{&:hover{width:10px;width:calc(var(--w)*2)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{&:hover{width:calc(var(--w)*2)}}
```

## prints {"mode":"copy"}: code

```
.p{&:hover{width:10px;width:calc(var(--w)*2)}}
```
