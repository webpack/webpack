## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,14] whitespace[14,15] right-curly-bracket[15,16] whitespace[16,17] ident[17,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,21] ident[21,26] colon[26,27] whitespace[27,28] ident[28,32] whitespace[32,33] right-curly-bracket[33,34] whitespace[34,35] at-keyword[35,41|36,41] whitespace[41,42] ident[42,48] whitespace[48,49] left-curly-bracket[49,50] whitespace[50,51] ident[51,52] whitespace[52,53] left-curly-bracket[53,54] whitespace[54,55] ident[55,60] colon[60,61] whitespace[61,62] ident[62,67] whitespace[67,68] right-curly-bracket[68,69] whitespace[69,70] right-curly-bracket[70,71] whitespace[71,72] end=72
```

## parses: tree

```
Stylesheet[0,72]
  rules[0]: QualifiedRule[0,16] block[2,16]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,15] name="color" name[4,9] value[11,14]
      value: Ident[11,14] value="red"
  rules[1]: QualifiedRule[17,34] block[19,34]
    prelude[0]: Ident[17,18] value="b"
    prelude[1]: Whitespace[18,19] value=" "
    declarations: Declaration[21,33] name="color" name[21,26] value[28,32]
      value: Ident[28,32] value="blue"
  rules[2]: AtRule[35,71] name="media" name[36,41] block[49,71]
    prelude[0]: Whitespace[41,42] value=" "
    prelude[1]: Ident[42,48] value="screen"
    prelude[2]: Whitespace[48,49] value=" "
    rules: QualifiedRule[51,69] block[53,69]
      prelude[0]: Ident[51,52] value="c"
      prelude[1]: Whitespace[52,53] value=" "
      declarations: Declaration[55,68] name="color" name[55,60] value[62,67]
        value: Ident[62,67] value="green"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
}
b {
  color: blue;
}
@media screen {
  c {
    color: green;
  }
}
```

## prints {"mode":"minify"}: code

```
a{color:red}b{color:blue}@media screen{c{color:green}}
```

## prints {"mode":"copy"}: code

```
a { color: red }
b { color: blue }
@media screen { c { color: green } }

```
