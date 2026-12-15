## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,16] left-curly-bracket[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,20] colon[20,21] ident[21,25] right-curly-bracket[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: AtRule[0,27] name="supports" name[1,9] block[16,27]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,16] value="screen"
    rules: QualifiedRule[17,26] block[18,26]
      prelude: Ident[17,18] value="a"
      declarations: Declaration[19,25] name="b" name[19,20] value[21,25]
        value: Ident[21,25] value="blue"
```

## prints {"mode":"beautify"}: code

```
@supports screen {
  a {
    b: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports screen{a{b:blue}}
```

## prints {"mode":"copy"}: code

```
@supports screen{a{b:blue}}
```
