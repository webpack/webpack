## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] left-curly-bracket[3,4] ident[4,7] colon[7,8] number[8,9]integer right-curly-bracket[9,10] delim[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,16] colon[16,17] number[17,18]integer right-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    rules[0]: QualifiedRule[2,10] block[3,10]
      prelude: Delim[2,3] value="&"
      declarations: Declaration[4,9] name="top" name[4,7] value[8,9]
        value: Number[8,9] value=0 integer value[8,9]
    rules[1]: QualifiedRule[10,19] block[12,19]
      prelude[0]: Delim[10,11] value="."
      prelude[1]: Ident[11,12] value="y"
      declarations: Declaration[13,18] name="top" name[13,16] value[17,18]
        value: Number[17,18] value=0 integer value[17,18]
```

## prints {"mode":"beautify"}: code

```
a {
  & {
    top: 0;
  }
  .y {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
a{&,.y{top:0}}
```

## prints {"mode":"copy"}: code

```
a{&{top:0}.y{top:0}}
```
