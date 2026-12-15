## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] delim[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] hash[23,30|24,30]# semicolon[30,31] ident[31,37] colon[37,38] dimension[38,41|38,39|39,41]integer whitespace[41,42] dimension[42,45|42,43|43,45]integer whitespace[45,46] dimension[46,49|46,47|47,49]integer whitespace[49,50] dimension[50,53|50,51|51,53]integer right-curly-bracket[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: AtRule[0,55] name="media" name[1,6] block[13,55]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules: QualifiedRule[14,54] block[16,54]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,16] value="a"
      declarations[0]: Declaration[17,30] name="color" name[17,22] value[23,30]
        value: Hash[23,30] value="ff0000" id name[24,30]
      declarations[1]: Declaration[31,53] name="margin" name[31,37] value[38,53]
        value[0]: Dimension[38,41] name="px" value=1 integer name[39,41] value[38,39]
        value[1]: Whitespace[41,42] value=" "
        value[2]: Dimension[42,45] name="px" value=2 integer name[43,45] value[42,43]
        value[3]: Whitespace[45,46] value=" "
        value[4]: Dimension[46,49] name="px" value=1 integer name[47,49] value[46,47]
        value[5]: Whitespace[49,50] value=" "
        value[6]: Dimension[50,53] name="px" value=2 integer name[51,53] value[50,51]
```

## prints {"mode":"beautify"}: code

```
@media screen {
  .a {
    color: #ff0000;
    margin: 1px 2px 1px 2px;
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen{.a{color:red;margin:1px 2px}}
```

## prints {"mode":"copy"}: code

```
@media screen{.a{color:#ff0000;margin:1px 2px 1px 2px}}
```
