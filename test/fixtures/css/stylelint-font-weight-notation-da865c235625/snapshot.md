## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] comment[17,27|19,25|17,19]/* whitespace[27,28] number[28,31]integer semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,31] name="font-weight" name[4,15] value[28,31]
      value: Number[28,31] value=400 integer value[28,31]
```

## prints {"mode":"beautify"}: code

```
a {
  font-weight: /* bold */ 400;
}

```

## prints {"mode":"minify"}: code

```
a{font-weight:400}
```

## prints {"mode":"copy"}: code

```
a { font-weight: /* bold */ 400; }
```
