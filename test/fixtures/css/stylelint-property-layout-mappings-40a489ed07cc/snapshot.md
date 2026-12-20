## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] ident[16,19] whitespace[19,20] number[20,21]integer whitespace[21,22] ident[22,26] semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,26] name="transition" name[4,14] value[16,26]
      value[0]: Ident[16,19] value="all"
      value[1]: Whitespace[19,20] value=" "
      value[2]: Number[20,21] value=0 integer value[20,21]
      value[3]: Whitespace[21,22] value=" "
      value[4]: Ident[22,26] value="ease"
```

## prints {"mode":"beautify"}: code

```
a {
  transition: all 0 ease;
}

```

## prints {"mode":"minify"}: code

```
a{transition:all 0 ease}
```

## prints {"mode":"copy"}: code

```
a { transition: all 0 ease; }
```
