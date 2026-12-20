## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,10] colon[10,11] number[11,12]integer right-curly-bracket[12,13] at-keyword[13,19|14,19] whitespace[19,20] ident[20,25] left-curly-bracket[25,26] delim[26,27] ident[27,28] whitespace[28,29] delim[29,30] ident[30,31] left-curly-bracket[31,32] ident[32,36] colon[36,37] number[37,38]integer right-curly-bracket[38,39] right-curly-bracket[39,40] delim[40,41] ident[41,42] whitespace[42,43] delim[43,44] ident[44,45] left-curly-bracket[45,46] ident[46,50] colon[50,51] number[51,52]integer right-curly-bracket[52,53] at-keyword[53,59|54,59] whitespace[59,60] ident[60,65] left-curly-bracket[65,66] delim[66,67] ident[67,68] whitespace[68,69] delim[69,70] ident[70,71] left-curly-bracket[71,72] ident[72,76] colon[76,77] number[77,78]integer right-curly-bracket[78,79] right-curly-bracket[79,80] end=80
```

## parses: tree

```
Stylesheet[0,80]
  rules[0]: QualifiedRule[0,13] block[5,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="k"
    prelude[2]: Whitespace[2,3] value=" "
    prelude[3]: Delim[3,4] value="."
    prelude[4]: Ident[4,5] value="l"
    declarations: Declaration[6,12] name="left" name[6,10] value[11,12]
      value: Number[11,12] value=0 integer value[11,12]
  rules[1]: AtRule[13,40] name="media" name[14,19] block[25,40]
    prelude[0]: Whitespace[19,20] value=" "
    prelude[1]: Ident[20,25] value="print"
    rules: QualifiedRule[26,39] block[31,39]
      prelude[0]: Delim[26,27] value="."
      prelude[1]: Ident[27,28] value="k"
      prelude[2]: Whitespace[28,29] value=" "
      prelude[3]: Delim[29,30] value="."
      prelude[4]: Ident[30,31] value="l"
      declarations: Declaration[32,38] name="left" name[32,36] value[37,38]
        value: Number[37,38] value=0 integer value[37,38]
  rules[2]: QualifiedRule[40,53] block[45,53]
    prelude[0]: Delim[40,41] value="."
    prelude[1]: Ident[41,42] value="l"
    prelude[2]: Whitespace[42,43] value=" "
    prelude[3]: Delim[43,44] value="."
    prelude[4]: Ident[44,45] value="m"
    declarations: Declaration[46,52] name="left" name[46,50] value[51,52]
      value: Number[51,52] value=0 integer value[51,52]
  rules[3]: AtRule[53,80] name="media" name[54,59] block[65,80]
    prelude[0]: Whitespace[59,60] value=" "
    prelude[1]: Ident[60,65] value="print"
    rules: QualifiedRule[66,79] block[71,79]
      prelude[0]: Delim[66,67] value="."
      prelude[1]: Ident[67,68] value="k"
      prelude[2]: Whitespace[68,69] value=" "
      prelude[3]: Delim[69,70] value="."
      prelude[4]: Ident[70,71] value="l"
      declarations: Declaration[72,78] name="left" name[72,76] value[77,78]
        value: Number[77,78] value=0 integer value[77,78]
```

## prints {"mode":"beautify"}: code

```
.k .l {
  left: 0;
}
@media print {
  .k .l {
    left: 0;
  }
}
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
.k .l{left:0}@media print{.k .l{left:0}}.l .m{left:0}@media print{.k .l{left:0}}
```
