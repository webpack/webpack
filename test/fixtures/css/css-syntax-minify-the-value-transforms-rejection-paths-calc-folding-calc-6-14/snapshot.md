## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] left-parenthesis[9,10] number[10,11]integer delim[11,12] number[12,14]integer whitespace[14,15] delim[15,16] whitespace[16,17] number[17,21]number right-parenthesis[21,22] delim[22,23] dimension[23,26|23,24|24,26]integer right-parenthesis[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="x" name[2,3] value[4,27]
      value: Function[4,27] name="calc" name[4,8]
        value[0]: SimpleBlock[9,22] value="("
          value[0]: Number[10,11] value=6 integer value[10,11]
          value[1]: Delim[11,12] value="/"
          value[2]: Number[12,14] value=14 integer value[12,14]
          value[3]: Whitespace[14,15] value=" "
          value[4]: Delim[15,16] value="-"
          value[5]: Whitespace[16,17] value=" "
          value[6]: Number[17,21] value=0.375 value[17,21]
        value[1]: Delim[22,23] value="*"
        value[2]: Dimension[23,26] name="em" value=1 integer name[24,26] value[23,24]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc((6 / 14 - 0.375) * 1em);
}

```

## prints {"mode":"minify"}: code

```
a{x:.053571428em}
```

## prints {"mode":"copy"}: code

```
a{x:calc((6/14 - .375)*1em)}
```
