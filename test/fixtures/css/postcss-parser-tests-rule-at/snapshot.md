## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,8] ident[8,13] colon[13,14] whitespace[14,15] dimension[15,19|15,17|17,19]integer semicolon[19,20] whitespace[20,25] ident[25,31] colon[31,32] whitespace[32,33] number[33,34]integer whitespace[34,35] at-keyword[35,41|36,41] semicolon[41,42] whitespace[42,47] at-keyword[47,53|48,53] whitespace[53,54] ident[54,60] whitespace[60,61] left-curly-bracket[61,62] whitespace[62,71] ident[71,77] colon[77,78] whitespace[78,79] dimension[79,84|79,82|82,84]integer semicolon[84,85] whitespace[85,90] right-curly-bracket[90,91] whitespace[91,92] right-curly-bracket[92,93] whitespace[93,94] end=94
```

## parses: tree

```
Stylesheet[0,94]
  rules: QualifiedRule[0,93] block[2,93]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[8,19] name="width" name[8,13] value[15,19]
      value: Dimension[15,19] name="px" value=10 integer name[17,19] value[15,17]
    declarations[1]: Declaration[25,41] name="margin" name[25,31] value[33,41]
      value[0]: Number[33,34] value=0 integer value[33,34]
      value[1]: Whitespace[34,35] value=" "
      value[2]: AtKeyword[35,41] value="width" name[36,41]
    rules: AtRule[47,91] name="mixin" name[48,53] block[61,91]
      prelude[0]: Whitespace[53,54] value=" "
      prelude[1]: Ident[54,60] value="mobile"
      prelude[2]: Whitespace[60,61] value=" "
      declarations: Declaration[71,84] name="height" name[71,77] value[79,84]
        value: Dimension[79,84] name="px" value=100 integer name[82,84] value[79,82]
```

## prints {"mode":"beautify"}: code

```
a {
  width: 10px;
  margin: 0 @width;
  @mixin mobile {
    height: 100px;
  }
}

```

## prints {"mode":"minify"}: code

```
a{width:10px;margin:0@width;@mixin mobile{height:100px}}
```

## prints {"mode":"copy"}: code

```
a {
    width: 10px;
    margin: 0 @width;
    @mixin mobile {
        height: 100px;
    }
}

```
