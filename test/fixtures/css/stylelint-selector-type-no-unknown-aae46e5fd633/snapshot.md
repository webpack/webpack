## tokenizes: tokens

```
ident[0,5] colon[5,6] ident[6,17] colon[17,18] function[18,22|18,21] colon[22,23] ident[23,30] right-parenthesis[30,31] whitespace[31,32] left-curly-bracket[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[32,34]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: Colon[5,6] value=":"
    prelude[2]: Ident[6,17] value="first-child"
    prelude[3]: Colon[17,18] value=":"
    prelude[4]: Function[18,31] name="not" name[18,21]
      value[0]: Colon[22,23] value=":"
      value[1]: Ident[23,30] value="checked"
    prelude[5]: Whitespace[31,32] value=" "
```

## prints {"mode":"beautify"}: code

```
input:first-child:not(:checked) {
}

```

## prints {"mode":"copy"}: code

```
input:first-child:not(:checked) {}
```
