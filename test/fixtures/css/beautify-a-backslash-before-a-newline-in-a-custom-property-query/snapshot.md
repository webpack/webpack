## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,14] colon[14,15] warning[15,16]:invalid-escape delim[15,16] whitespace[16,17] right-parenthesis[17,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,21] ident[21,22] whitespace[22,23] left-curly-bracket[23,24] whitespace[24,25] ident[25,30] colon[30,31] whitespace[31,32] ident[32,35] whitespace[35,36] right-curly-bracket[36,37] whitespace[37,38] right-curly-bracket[38,39] whitespace[39,40] at-keyword[40,49|41,49] whitespace[49,50] left-parenthesis[50,51] ident[51,54] colon[54,55] warning[55,56]:invalid-escape delim[55,56] whitespace[56,57] comment[57,64|59,62|57,59]/* right-parenthesis[64,65] whitespace[65,66] left-curly-bracket[66,67] whitespace[67,68] ident[68,69] whitespace[69,70] left-curly-bracket[70,71] whitespace[71,72] ident[72,77] colon[77,78] whitespace[78,79] ident[79,82] whitespace[82,83] right-curly-bracket[83,84] whitespace[84,85] right-curly-bracket[85,86] whitespace[86,87] end=87
```

## parses: tree

```
Stylesheet[0,87]
  rules[0]: AtRule[0,39] name="supports" name[1,9] block[19,39]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,18] value="("
      value[0]: Ident[11,14] value="--a"
      value[1]: Colon[14,15] value=":"
      value[2]: Delim[15,16] value="�"
      value[3]: Whitespace[16,17] value="\n"
    prelude[2]: Whitespace[18,19] value=" "
    rules: QualifiedRule[21,37] block[23,37]
      prelude[0]: Ident[21,22] value="a"
      prelude[1]: Whitespace[22,23] value=" "
      declarations: Declaration[25,36] name="color" name[25,30] value[32,35]
        value: Ident[32,35] value="red"
  rules[1]: AtRule[40,86] name="supports" name[41,49] block[66,86]
    prelude[0]: Whitespace[49,50] value=" "
    prelude[1]: SimpleBlock[50,65] value="("
      value[0]: Ident[51,54] value="--a"
      value[1]: Colon[54,55] value=":"
      value[2]: Delim[55,56] value="�"
      value[3]: Whitespace[56,57] value="\n"
    prelude[2]: Whitespace[65,66] value=" "
    rules: QualifiedRule[68,84] block[70,84]
      prelude[0]: Ident[68,69] value="a"
      prelude[1]: Whitespace[69,70] value=" "
      declarations: Declaration[72,83] name="color" name[72,77] value[79,82]
        value: Ident[79,82] value="red"
```

## parses: errors

```
warning[15,16]:invalid-escape warning[55,56]:invalid-escape
```

## prints {"mode":"beautify"}: code

```
@supports (--a:\
) {
  a {
    color: red;
  }
}
@supports (--a:\
/* b */) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(--a:\
){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports (--a:\
) { a { color: red } }
@supports (--a:\
/* b */) { a { color: red } }

```
