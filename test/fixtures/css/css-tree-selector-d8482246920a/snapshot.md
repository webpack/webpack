## tokenizes: tokens

```
ident[0,1] whitespace[1,3] delim[3,4] whitespace[4,6] ident[6,7] whitespace[7,9] ident[9,10] whitespace[10,12] delim[12,13] whitespace[13,15] ident[15,16] whitespace[16,18] ident[18,19] left-curly-bracket[19,20] ident[20,25] colon[25,26] ident[26,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[19,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,3] value="  "
    prelude[2]: Delim[3,4] value="+"
    prelude[3]: Whitespace[4,6] value="  "
    prelude[4]: Ident[6,7] value="b"
    prelude[5]: Whitespace[7,9] value="  "
    prelude[6]: Ident[9,10] value="c"
    prelude[7]: Whitespace[10,12] value="  "
    prelude[8]: Delim[12,13] value="~"
    prelude[9]: Whitespace[13,15] value="  "
    prelude[10]: Ident[15,16] value="d"
    prelude[11]: Whitespace[16,18] value="  "
    prelude[12]: Ident[18,19] value="e"
    declarations: Declaration[20,29] name="color" name[20,25] value[26,29]
      value: Ident[26,29] value="red"
```

## prints {"mode":"beautify"}: code

```
a + b c ~ d e {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a+b c~d e{color:red}
```

## prints {"mode":"copy"}: code

```
a  +  b  c  ~  d  e{color:red}
```
