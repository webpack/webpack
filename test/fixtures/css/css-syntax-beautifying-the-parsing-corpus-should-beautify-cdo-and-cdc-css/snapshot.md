## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,12] colon[12,13] whitespace[13,14] ident[14,17] semicolon[17,18] whitespace[18,19] right-curly-bracket[19,20] ident[20,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,26] ident[26,31] colon[31,32] whitespace[32,33] ident[33,36] semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] delim[39,40] ident[40,45] whitespace[45,46] left-curly-bracket[46,47] whitespace[47,48] ident[48,53] colon[53,54] whitespace[54,55] ident[55,58] semicolon[58,59] whitespace[59,60] right-curly-bracket[60,61] delim[61,62] ident[62,66] whitespace[66,67] left-curly-bracket[67,68] whitespace[68,69] right-curly-bracket[69,70] end=70
```

## parses: tree

```
Stylesheet[0,70]
  rules[0]: QualifiedRule[0,20] block[5,20]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,17] name="color" name[7,12] value[14,17]
      value: Ident[14,17] value="red"
  rules[1]: QualifiedRule[20,39] block[24,39]
    prelude[0]: Ident[20,23] value="div"
    prelude[1]: Whitespace[23,24] value=" "
    declarations: Declaration[26,36] name="color" name[26,31] value[33,36]
      value: Ident[33,36] value="red"
  rules[2]: QualifiedRule[39,61] block[46,61]
    prelude[0]: Delim[39,40] value="."
    prelude[1]: Ident[40,45] value="class"
    prelude[2]: Whitespace[45,46] value=" "
    declarations: Declaration[48,58] name="color" name[48,53] value[55,58]
      value: Ident[55,58] value="red"
  rules[3]: QualifiedRule[61,70] block[67,70]
    prelude[0]: Delim[61,62] value="."
    prelude[1]: Ident[62,66] value="test"
    prelude[2]: Whitespace[66,67] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo {
  color: red;
}
div {
  color: red;
}
.class {
  color: red;
}
.test {
}

```

## prints {"mode":"minify"}: code

```
.class,.foo,div{color:red}
```

## prints {"mode":"copy"}: code

```
.foo {
color: red;
}div {
color: red;
}.class {
color: red;
}.test {
}
```
