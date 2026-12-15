## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,9|2,8] delim[9,10] ident[10,11] right-parenthesis[11,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[12,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,12] name="global" name[2,8]
      value[0]: Delim[9,10] value="."
      value[1]: Ident[10,11] value="b"
    declarations: Declaration[13,22] name="color" name[13,18] value[19,22]
      value: Ident[19,22] value="red"
```

## prints {"mode":"beautify"}: code

```
a:global(.b) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a:global(.b){color:red}
```

## prints {"mode":"copy"}: code

```
a:global(.b){color:red}
```
