## tokenizes: tokens

```
ident[0,1] comma[1,2] whitespace[2,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] comment[8,34|10,32|8,10]/* whitespace[34,36] ident[36,41] colon[41,42] whitespace[42,43] ident[43,47] semicolon[47,48] whitespace[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[6,50]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Whitespace[2,4] value="\n "
    prelude[3]: Ident[4,5] value="b"
    prelude[4]: Whitespace[5,6] value=" "
    declarations: Declaration[36,47] name="color" name[36,41] value[43,47]
      value: Ident[43,47] value="pink"
```

## prints {"mode":"beautify"}: code

```
a,
b {
  /** shared-line comment */
  color: pink;
}

```

## prints {"mode":"minify"}: code

```
a,b{color:pink}
```

## prints {"mode":"copy"}: code

```
a,
 b { /** shared-line comment */
 color: pink; }
```
