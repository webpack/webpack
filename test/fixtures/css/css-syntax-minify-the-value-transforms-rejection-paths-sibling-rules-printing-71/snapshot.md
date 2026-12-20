## tokenizes: tokens

```
ident[0,4] left-curly-bracket[4,5] ident[5,8] colon[8,9] number[9,10]integer right-curly-bracket[10,11] colon[11,12] function[12,18|12,17] delim[18,19] ident[19,20] right-parenthesis[20,21] left-curly-bracket[21,22] ident[22,25] colon[25,26] number[26,27]integer right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules[0]: QualifiedRule[0,11] block[4,11]
    prelude: Ident[0,4] value="body"
    declarations: Declaration[5,10] name="top" name[5,8] value[9,10]
      value: Number[9,10] value=0 integer value[9,10]
  rules[1]: QualifiedRule[11,28] block[21,28]
    prelude[0]: Colon[11,12] value=":"
    prelude[1]: Function[12,21] name="local" name[12,17]
      value[0]: Delim[18,19] value="."
      value[1]: Ident[19,20] value="x"
    declarations: Declaration[22,27] name="top" name[22,25] value[26,27]
      value: Number[26,27] value=0 integer value[26,27]
```

## prints {"mode":"beautify"}: code

```
body {
  top: 0;
}
:local(.x) {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
body{top:0}:local(.x){top:0}
```

## prints {"mode":"copy"}: code

```
body{top:0}:local(.x){top:0}
```
