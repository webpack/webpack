## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,11] colon[11,12] dimension[12,16|12,14|14,16]integer semicolon[16,17] ident[17,22] colon[22,23] function[23,28|23,27] function[28,32|28,31] ident[32,35] right-parenthesis[35,36] delim[36,37] number[37,38]integer right-parenthesis[38,39] right-curly-bracket[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[2,41]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,40] block[5,40]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="a"
      declarations[0]: Declaration[6,16] name="width" name[6,11] value[12,16]
        value: Dimension[12,16] name="px" value=10 integer name[14,16] value[12,14]
      declarations[1]: Declaration[17,39] name="width" name[17,22] value[23,39]
        value: Function[23,39] name="calc" name[23,27]
          value[0]: Function[28,36] name="var" name[28,31]
            value: Ident[32,35] value="--w"
          value[1]: Delim[36,37] value="*"
          value[2]: Number[37,38] value=2 integer value[37,38]
```

## prints {"mode":"beautify"}: code

```
.p {
  .a {
    width: 10px;
    width: calc(var(--w) * 2);
  }
}

```

## prints {"mode":"minify"}: code

```
.p{.a{width:10px;width:calc(var(--w)*2)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{.a{width:calc(var(--w)*2)}}
```

## prints {"mode":"copy"}: code

```
.p{.a{width:10px;width:calc(var(--w)*2)}}
```
