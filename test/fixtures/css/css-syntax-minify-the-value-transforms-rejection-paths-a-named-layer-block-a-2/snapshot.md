## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] right-curly-bracket[9,10] at-keyword[10,16|11,16] whitespace[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,22] colon[22,23] number[23,24]integer right-curly-bracket[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules[0]: AtRule[0,10] name="layer" name[1,6] block[8,10]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
  rules[1]: AtRule[10,26] name="layer" name[11,16] block[18,26]
    prelude[0]: Whitespace[16,17] value=" "
    prelude[1]: Ident[17,18] value="a"
    rules: QualifiedRule[19,25] block[20,25]
      prelude: Ident[19,20] value="i"
      declarations: Declaration[21,24] name="t" name[21,22] value[23,24]
        value: Number[23,24] value=0 integer value[23,24]
```

## prints {"mode":"beautify"}: code

```
@layer a {
}
@layer a {
  i {
    t: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer a{i{t:0}}
```

## prints {"mode":"copy"}: code

```
@layer a{}@layer a{i{t:0}}
```
