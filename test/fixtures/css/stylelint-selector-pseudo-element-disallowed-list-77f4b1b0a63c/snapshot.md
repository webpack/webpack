## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,6|2,5] colon[6,7] colon[7,8] ident[8,18] right-parenthesis[18,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[20,22]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,19] name="not" name[2,5]
      value[0]: Colon[6,7] value=":"
      value[1]: Colon[7,8] value=":"
      value[2]: Ident[8,18] value="first-line"
    prelude[3]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
a:not(::first-line) {
}

```

## prints {"mode":"copy"}: code

```
a:not(::first-line) {}
```
