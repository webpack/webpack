## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,15] semicolon[15,16] whitespace[16,17] comment[17,31|19,29|17,19]/* whitespace[31,32] comment[32,46|34,44|32,34]/* whitespace[46,47] ident[47,50] colon[50,51] whitespace[51,52] number[52,53]integer semicolon[53,54] whitespace[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[2,56]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,15] name="color" name[4,9] value[11,15]
      value: Ident[11,15] value="pink"
    declarations[1]: Declaration[47,53] name="top" name[47,50] value[52,53]
      value: Number[52,53] value=0 integer value[52,53]
```

## prints {"mode":"beautify"}: code

```
a {
  color: pink;
  /** comment */
  /** comment */
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a{color:pink;top:0}
```

## prints {"mode":"copy"}: code

```
a { color: pink;
/** comment */
/** comment */
top: 0; }
```
