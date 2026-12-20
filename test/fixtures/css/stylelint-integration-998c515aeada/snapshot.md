## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,15] semicolon[15,16] right-curly-bracket[16,17] whitespace[17,18] comment[18,56|20,54|18,20]/* whitespace[56,57] ident[57,58] whitespace[58,59] left-curly-bracket[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules[0]: QualifiedRule[0,17] block[2,17]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,15] name="color" name[4,9] value[11,15]
      value: Ident[11,15] value="pink"
  rules[1]: QualifiedRule[57,61] block[59,61]
    prelude[0]: Ident[57,58] value="a"
    prelude[1]: Whitespace[58,59] value=" "
```

## prints {"mode":"beautify"}: code

```
b {
  color: pink;
}
/* stylelint-disable -- Description */
a {
}

```

## prints {"mode":"minify"}: code

```
b{color:pink}
```

## prints {"mode":"copy"}: code

```
b { color: pink;}
/* stylelint-disable -- Description */
a {}
```
