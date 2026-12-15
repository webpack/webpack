## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] dimension[4,9|4,5|5,9]integer semicolon[9,10] ident[10,11] colon[11,12] percentage[12,15|12,14]integer semicolon[15,16] ident[16,17] colon[17,18] number[18,25]number semicolon[25,26] ident[26,27] colon[27,28] ident[28,29] delim[29,30] ident[30,31] right-curly-bracket[31,32] comment[32,39|34,37|32,34]/* ident[39,40] left-curly-bracket[40,41] ident[41,42] colon[42,43] error[44,45]:eof-in-escape ident[43,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules[0]: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,9] name="w" name[2,3] value[4,9]
      value: Dimension[4,9] name="px" value=1 integer name[5,9] value[4,5]
    declarations[1]: Declaration[10,15] name="p" name[10,11] value[12,15]
      value: Percentage[12,15] value=50 integer value[12,14]
    declarations[2]: Declaration[16,25] name="n" name[16,17] value[18,25]
      value: Number[18,25] value=15 value[18,25]
    declarations[3]: Declaration[26,31] name="i" name[26,27] value[28,31]
      value: Ident[28,31] value="a�b"
  rules[1]: QualifiedRule[39,45] block[40,45]
    prelude: Ident[39,40] value="z"
    declarations: Declaration[41,45] name="y" name[41,42] value[43,45]
      value: Ident[43,45] value="q�"
```

## parses: errors

```
error[44,45]:eof-in-escape
```

## prints {"mode":"beautify"}: code

```
a {
  w: 1\70x;
  p: 50%;
  n: +1.5e1;
  i: a�b;
} /* c */
z {
  y: q�;
}

```

## prints {"mode":"minify"}: code

```
a{w:1\70x;p:50%;n:15;i:a�b}z{y:q�}
```

## prints {"mode":"copy"}: code

```
"a{w:1\\70x;p:50%;n:+1.50e1;i:a\u0000b}/* c */z{y:q\\"
```
