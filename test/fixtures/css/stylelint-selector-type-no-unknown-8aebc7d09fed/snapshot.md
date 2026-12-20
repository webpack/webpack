## tokenizes: tokens

```
ident[0,5] colon[5,6] function[6,10|6,9] ident[10,17] right-parenthesis[17,18] whitespace[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[19,21]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: Colon[5,6] value=":"
    prelude[2]: Function[6,18] name="not" name[6,9]
      value: Ident[10,17] value="unknown"
    prelude[3]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
input:not(unknown) {
}

```

## prints {"mode":"copy"}: code

```
input:not(unknown) {}
```
