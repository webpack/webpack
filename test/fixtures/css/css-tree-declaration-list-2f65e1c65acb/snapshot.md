## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] ident[3,6] whitespace[6,7] delim[7,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,11] ident[11,16] colon[16,17] whitespace[17,18] ident[18,23] semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] semicolon[26,27] whitespace[27,28] ident[28,31] colon[31,32] ident[32,37] whitespace[37,38] left-curly-bracket[38,39] whitespace[39,40] ident[40,45] colon[45,46] whitespace[46,47] ident[47,50] semicolon[50,51] whitespace[51,52] right-curly-bracket[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[1,54]
    prelude: Ident[0,1] value="a"
    rules[0]: QualifiedRule[2,26] block[9,26]
      prelude[0]: Delim[2,3] value="."
      prelude[1]: Ident[3,6] value="bar"
      prelude[2]: Whitespace[6,7] value=" "
      prelude[3]: Delim[7,8] value="&"
      prelude[4]: Whitespace[8,9] value=" "
      declarations: Declaration[11,23] name="color" name[11,16] value[18,23]
        value: Ident[18,23] value="green"
    rules[1]: QualifiedRule[28,53] block[38,53]
      prelude[0]: Ident[28,31] value="div"
      prelude[1]: Colon[31,32] value=":"
      prelude[2]: Ident[32,37] value="hover"
      prelude[3]: Whitespace[37,38] value=" "
      declarations: Declaration[40,50] name="color" name[40,45] value[47,50]
        value: Ident[47,50] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  .bar & {
    color: green;
  }
  div:hover {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
a{.bar &{color:green}div:hover{color:red}}
```

## prints {"mode":"copy"}: code

```
a{.bar & { color: green; }; div:hover { color: red; }}
```
