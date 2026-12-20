## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,15] semicolon[15,16] right-curly-bracket[16,17] whitespace[17,18] comment[18,41|20,39|18,20]/* whitespace[41,42] ident[42,43] whitespace[43,44] left-curly-bracket[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules[0]: QualifiedRule[0,17] block[2,17]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,15] name="color" name[4,9] value[11,15]
      value: Ident[11,15] value="pink"
  rules[1]: QualifiedRule[42,46] block[44,46]
    prelude[0]: Ident[42,43] value="a"
    prelude[1]: Whitespace[43,44] value=" "
```

## prints {"mode":"beautify"}: code

```
b {
  color: pink;
}
/* stylelint-disable */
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
/* stylelint-disable */
a {}
```
