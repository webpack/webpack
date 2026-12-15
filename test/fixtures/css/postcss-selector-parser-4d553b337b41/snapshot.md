## tokenizes: tokens

```
ident[0,2] colon[2,3] function[3,7|3,6] ident[7,9] colon[9,10] function[10,14|10,13] ident[14,16] right-parenthesis[16,17] right-parenthesis[17,18] right-parenthesis[18,19] left-curly-bracket[19,20] ident[20,25] colon[25,26] ident[26,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[19,30]
    prelude[0]: Ident[0,2] value="h1"
    prelude[1]: Colon[2,3] value=":"
    prelude[2]: Function[3,18] name="not" name[3,6]
      value[0]: Ident[7,9] value="h2"
      value[1]: Colon[9,10] value=":"
      value[2]: Function[10,17] name="not" name[10,13]
        value: Ident[14,16] value="h3"
    prelude[3]: RightParenthesis[18,19] value=")"
    declarations: Declaration[20,29] name="color" name[20,25] value[26,29]
      value: Ident[26,29] value="red"
```

## prints {"mode":"beautify"}: code

```
h1:not(h2:not(h3))) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
h1:not(h2:not(h3))){color:red}
```

## prints {"mode":"copy"}: code

```
h1:not(h2:not(h3))){color:red}
```
