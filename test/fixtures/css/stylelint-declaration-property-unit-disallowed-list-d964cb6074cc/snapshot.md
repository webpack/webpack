## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,23] colon[23,24] whitespace[24,25] number[25,26]integer whitespace[26,27] percentage[27,30|27,29]integer semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="background-position" name[4,23] value[25,30]
      value[0]: Number[25,26] value=0 integer value[25,26]
      value[1]: Whitespace[26,27] value=" "
      value[2]: Percentage[27,30] value=10 integer value[27,29]
```

## prints {"mode":"beautify"}: code

```
a {
  background-position: 0 10%;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:0 10%}
```

## prints {"mode":"copy"}: code

```
a { background-position: 0 10%; }
```
