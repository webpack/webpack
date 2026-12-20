## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,15] semicolon[15,16] whitespace[16,18] comment[18,32|20,30|18,20]/* whitespace[32,33] comment[33,47|35,45|33,35]/* whitespace[47,48] ident[48,51] colon[51,52] whitespace[52,53] number[53,54]integer semicolon[54,55] whitespace[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: QualifiedRule[0,57] block[2,57]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,15] name="color" name[4,9] value[11,15]
      value: Ident[11,15] value="pink"
    declarations[1]: Declaration[48,54] name="top" name[48,51] value[53,54]
      value: Number[53,54] value=0 integer value[53,54]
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
