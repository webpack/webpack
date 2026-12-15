## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,15|4,14] ident[15,16] whitespace[16,17] delim[17,18] whitespace[18,19] number[19,20]integer right-parenthesis[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="p" name[2,3] value[4,21]
      value: Function[4,21] name="expression" name[4,14]
        value[0]: Ident[15,16] value="a"
        value[1]: Whitespace[16,17] value=" "
        value[2]: Delim[17,18] value="="
        value[3]: Whitespace[18,19] value=" "
        value[4]: Number[19,20] value=5 integer value[19,20]
```

## prints {"mode":"beautify"}: code

```
a {
  p: expression(a = 5);
}

```

## prints {"mode":"minify"}: code

```
a{p:expression(a = 5)}
```

## prints {"mode":"copy"}: code

```
a{p:expression(a = 5)}
```
