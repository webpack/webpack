## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] whitespace[13,14] delim[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,23] colon[23,24] number[24,25]integer right-curly-bracket[25,26] whitespace[26,27] delim[27,28] ident[28,29] left-curly-bracket[29,30] ident[30,35] colon[35,36] ident[36,39] right-curly-bracket[39,40] whitespace[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules[0]: QualifiedRule[0,13] block[2,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
  rules[1]: QualifiedRule[14,26] block[16,26]
    prelude[0]: Delim[14,15] value="."
    prelude[1]: Ident[15,16] value="b"
    declarations: Declaration[17,25] name="margin" name[17,23] value[24,25]
      value: Number[24,25] value=0 integer value[24,25]
  rules[2]: QualifiedRule[27,40] block[29,40]
    prelude[0]: Delim[27,28] value="."
    prelude[1]: Ident[28,29] value="c"
    declarations: Declaration[30,39] name="color" name[30,35] value[36,39]
      value: Ident[36,39] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
}
.b {
  margin: 0;
}
.c {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a{color:red}.b{margin:0}.c{color:red}
```

## prints {"mode":"minify","mergeDistantRules":true,"source":"in.css","content":".a{color:red}\n.b{margin:0}\n.c{color:red}\n"}: code

```
.a,.c{color:red}.b{margin:0}
```

## prints {"mode":"copy"}: code

```
.a{color:red}
.b{margin:0}
.c{color:red}

```

## prints {"mode":"minify","mergeDistantRules":true,"map":true}: code

```
.a,.c{color:red}.b{margin:0}
```

## prints {"mode":"minify","mergeDistantRules":true,"map":true}: map

```
1:0 .a,.c{color:red} <- 1:0
1:16 .b{margin:0} <- 2:0
```
