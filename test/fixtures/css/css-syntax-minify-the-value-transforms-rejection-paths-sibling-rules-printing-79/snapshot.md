## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,2] delim[2,3] ident[3,4] whitespace[4,5] ident[5,6] right-square-bracket[6,7] left-curly-bracket[7,8] ident[8,11] colon[11,12] number[12,13]integer right-curly-bracket[13,14] left-square-bracket[14,15] ident[15,16] right-square-bracket[16,17] left-curly-bracket[17,18] ident[18,21] colon[21,22] number[22,23]integer right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules[0]: QualifiedRule[0,14] block[7,14]
    prelude: SimpleBlock[0,7] value="["
      value[0]: Ident[1,2] value="a"
      value[1]: Delim[2,3] value="="
      value[2]: Ident[3,4] value="b"
      value[3]: Whitespace[4,5] value=" "
      value[4]: Ident[5,6] value="s"
    declarations: Declaration[8,13] name="top" name[8,11] value[12,13]
      value: Number[12,13] value=0 integer value[12,13]
  rules[1]: QualifiedRule[14,24] block[17,24]
    prelude: SimpleBlock[14,17] value="["
      value: Ident[15,16] value="c"
    declarations: Declaration[18,23] name="top" name[18,21] value[22,23]
      value: Number[22,23] value=0 integer value[22,23]
```

## prints {"mode":"beautify"}: code

```
[a="b" s] {
  top: 0;
}
[c] {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
[a=b s]{top:0}[c]{top:0}
```

## prints {"mode":"copy"}: code

```
[a=b s]{top:0}[c]{top:0}
```
