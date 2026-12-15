## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,6|2,5] whitespace[6,9] ident[9,11] whitespace[11,14] right-parenthesis[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[15,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,15] name="not" name[2,5]
      value[0]: Whitespace[6,9] value="   "
      value[1]: Ident[9,11] value="h2"
      value[2]: Whitespace[11,14] value="   "
    declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
      value: Ident[22,25] value="red"
```

## prints {"mode":"beautify"}: code

```
a:not(h2) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a:not(h2){color:red}
```

## prints {"mode":"copy"}: code

```
a:not(   h2   ){color:red}
```
