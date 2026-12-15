## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,15] semicolon[15,16] whitespace[16,17] comment[17,30|19,28|17,19]/* whitespace[30,31] ident[31,44] colon[44,45] whitespace[45,46] ident[46,51] semicolon[51,52] whitespace[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[2,54]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,15] name="color" name[4,9] value[11,15]
      value: Ident[11,15] value="pink"
    declarations[1]: Declaration[31,51] name="--custom-prop" name[31,44] value[46,51]
      value: Ident[46,51] value="value"
```

## prints {"mode":"beautify"}: code

```
a {
  color: pink; /* comment */
  --custom-prop: value;
}

```

## prints {"mode":"minify"}: code

```
a{color:pink;--custom-prop:value}
```

## prints {"mode":"copy"}: code

```
a {
color: pink; /* comment */
--custom-prop: value;
}
```
