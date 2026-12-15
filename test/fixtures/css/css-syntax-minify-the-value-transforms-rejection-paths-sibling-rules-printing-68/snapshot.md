## tokenizes: tokens

```
delim[0,1] delim[1,2] ident[2,3] left-curly-bracket[3,4] ident[4,7] colon[7,8] number[8,9]integer right-curly-bracket[9,10] delim[10,11] delim[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,17] colon[17,18] number[18,19]integer right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules[0]: QualifiedRule[0,10] block[3,10]
    prelude[0]: Delim[0,1] value="&"
    prelude[1]: Delim[1,2] value="."
    prelude[2]: Ident[2,3] value="x"
    declarations: Declaration[4,9] name="top" name[4,7] value[8,9]
      value: Number[8,9] value=0 integer value[8,9]
  rules[1]: QualifiedRule[10,20] block[13,20]
    prelude[0]: Delim[10,11] value="&"
    prelude[1]: Delim[11,12] value="."
    prelude[2]: Ident[12,13] value="y"
    declarations: Declaration[14,19] name="top" name[14,17] value[18,19]
      value: Number[18,19] value=0 integer value[18,19]
```

## prints {"mode":"beautify"}: code

```
&.x {
  top: 0;
}
&.y {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
&.x{top:0}&.y{top:0}
```

## prints {"mode":"copy"}: code

```
&.x{top:0}&.y{top:0}
```
