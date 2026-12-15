## tokenizes: tokens

```
ident[0,5] colon[5,6] function[6,10|6,9] colon[10,11] ident[11,18] right-parenthesis[18,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[20,22]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: Colon[5,6] value=":"
    prelude[2]: Function[6,19] name="not" name[6,9]
      value[0]: Colon[10,11] value=":"
      value[1]: Ident[11,18] value="checked"
    prelude[3]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
input:not(:checked) {
}

```

## prints {"mode":"copy"}: code

```
input:not(:checked) {}
```
