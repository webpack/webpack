## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] delim[3,4] ident[4,5] comma[5,6] delim[6,7] ident[7,8] whitespace[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,16] colon[16,17] number[17,18]integer right-curly-bracket[18,19] at-keyword[19,25|20,25] whitespace[25,26] ident[26,31] left-curly-bracket[31,32] delim[32,33] ident[33,34] whitespace[34,35] delim[35,36] ident[36,37] left-curly-bracket[37,38] ident[38,42] colon[42,43] number[43,44]integer right-curly-bracket[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules[0]: QualifiedRule[0,19] block[11,19]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="k"
    prelude[2]: Whitespace[2,3] value=" "
    prelude[3]: Delim[3,4] value="."
    prelude[4]: Ident[4,5] value="l"
    prelude[5]: Comma[5,6] value=","
    prelude[6]: Delim[6,7] value="."
    prelude[7]: Ident[7,8] value="l"
    prelude[8]: Whitespace[8,9] value=" "
    prelude[9]: Delim[9,10] value="."
    prelude[10]: Ident[10,11] value="m"
    declarations: Declaration[12,18] name="left" name[12,16] value[17,18]
      value: Number[17,18] value=0 integer value[17,18]
  rules[1]: AtRule[19,46] name="media" name[20,25] block[31,46]
    prelude[0]: Whitespace[25,26] value=" "
    prelude[1]: Ident[26,31] value="print"
    rules: QualifiedRule[32,45] block[37,45]
      prelude[0]: Delim[32,33] value="."
      prelude[1]: Ident[33,34] value="k"
      prelude[2]: Whitespace[34,35] value=" "
      prelude[3]: Delim[35,36] value="."
      prelude[4]: Ident[36,37] value="l"
      declarations: Declaration[38,44] name="left" name[38,42] value[43,44]
        value: Number[43,44] value=0 integer value[43,44]
```

## prints {"mode":"beautify"}: code

```
.k .l,
.l .m {
  left: 0;
}
@media print {
  .k .l {
    left: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
.k .l,.l .m{left:0}@media print{.k .l{left:0}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
.k .l,.l .m{left:0}@media print{.k .l{left:0}}
```

## prints {"mode":"copy"}: code

```
.k .l,.l .m{left:0}@media print{.k .l{left:0}}
```
