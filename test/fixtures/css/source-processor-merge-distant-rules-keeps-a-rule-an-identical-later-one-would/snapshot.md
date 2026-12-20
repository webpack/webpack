## tokenizes: tokens

```
delim[0,1] ident[1,32] left-curly-bracket[32,33] ident[33,34] colon[34,35] ident[35,36] right-curly-bracket[36,37] delim[37,38] ident[38,39] left-curly-bracket[39,40] ident[40,46] colon[46,47] number[47,48]integer right-curly-bracket[48,49] delim[49,50] ident[50,51] left-curly-bracket[51,52] ident[52,53] colon[53,54] ident[54,55] right-curly-bracket[55,56] delim[56,57] ident[57,58] left-curly-bracket[58,59] ident[59,65] colon[65,66] dimension[66,69|66,67|67,69]integer right-curly-bracket[69,70] delim[70,71] ident[71,102] left-curly-bracket[102,103] ident[103,104] colon[104,105] ident[105,106] right-curly-bracket[106,107] end=107
```

## parses: tree

```
Stylesheet[0,107]
  rules[0]: QualifiedRule[0,37] block[32,37]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,32] value="selector-long-enough-to-decline"
    declarations: Declaration[33,36] name="a" name[33,34] value[35,36]
      value: Ident[35,36] value="b"
  rules[1]: QualifiedRule[37,49] block[39,49]
    prelude[0]: Delim[37,38] value="."
    prelude[1]: Ident[38,39] value="q"
    declarations: Declaration[40,48] name="margin" name[40,46] value[47,48]
      value: Number[47,48] value=0 integer value[47,48]
  rules[2]: QualifiedRule[49,56] block[51,56]
    prelude[0]: Delim[49,50] value="."
    prelude[1]: Ident[50,51] value="c"
    declarations: Declaration[52,55] name="a" name[52,53] value[54,55]
      value: Ident[54,55] value="b"
  rules[3]: QualifiedRule[56,70] block[58,70]
    prelude[0]: Delim[56,57] value="."
    prelude[1]: Ident[57,58] value="z"
    declarations: Declaration[59,69] name="margin" name[59,65] value[66,69]
      value: Dimension[66,69] name="px" value=1 integer name[67,69] value[66,67]
  rules[4]: QualifiedRule[70,107] block[102,107]
    prelude[0]: Delim[70,71] value="."
    prelude[1]: Ident[71,102] value="selector-long-enough-to-decline"
    declarations: Declaration[103,106] name="a" name[103,104] value[105,106]
      value: Ident[105,106] value="b"
```

## prints {"mode":"beautify"}: code

```
.selector-long-enough-to-decline {
  a: b;
}
.q {
  margin: 0;
}
.c {
  a: b;
}
.z {
  margin: 1px;
}
.selector-long-enough-to-decline {
  a: b;
}

```

## prints {"mode":"minify"}: code

```
.q{margin:0}.c{a:b}.z{margin:1px}.selector-long-enough-to-decline{a:b}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
.c,.selector-long-enough-to-decline{a:b}.q{margin:0}.z{margin:1px}.selector-long-enough-to-decline{a:b}
```

## prints {"mode":"copy"}: code

```
.selector-long-enough-to-decline{a:b}.q{margin:0}.c{a:b}.z{margin:1px}.selector-long-enough-to-decline{a:b}
```
