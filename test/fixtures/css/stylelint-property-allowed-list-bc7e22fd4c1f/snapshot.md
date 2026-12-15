## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,21|15,20] number[21,22]integer right-parenthesis[22,23] semicolon[23,24] whitespace[24,25] ident[25,40] colon[40,41] whitespace[41,42] ident[42,47] semicolon[47,48] whitespace[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[2,50]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,23] name="transform" name[4,13] value[15,23]
      value: Function[15,23] name="scale" name[15,20]
        value: Number[21,22] value=1 integer value[21,22]
    declarations[1]: Declaration[25,47] name="background-size" name[25,40] value[42,47]
      value: Ident[42,47] value="cover"
```

## prints {"mode":"beautify"}: code

```
a {
  transform: scale(1);
  background-size: cover;
}

```

## prints {"mode":"minify"}: code

```
a{background-size:cover;transform:scale(1)}
```

## prints {"mode":"copy"}: code

```
a { transform: scale(1); background-size: cover; }
```
