## tokenizes: tokens

```
ident[0,2] colon[2,3] function[3,7|3,6] ident[7,9] colon[9,10] function[10,14|10,13] ident[14,16] right-parenthesis[16,17] right-parenthesis[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[18,29]
    prelude[0]: Ident[0,2] value="h1"
    prelude[1]: Colon[2,3] value=":"
    prelude[2]: Function[3,18] name="not" name[3,6]
      value[0]: Ident[7,9] value="h2"
      value[1]: Colon[9,10] value=":"
      value[2]: Function[10,17] name="not" name[10,13]
        value: Ident[14,16] value="h3"
    declarations: Declaration[19,28] name="color" name[19,24] value[25,28]
      value: Ident[25,28] value="red"
```

## prints {"mode":"beautify"}: code

```
h1:not(h2:not(h3)) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
h1:not(h2:not(h3)){color:red}
```

## prints {"mode":"copy"}: code

```
h1:not(h2:not(h3)){color:red}
```
