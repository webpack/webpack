## tokenizes: tokens

```
ident[0,5] colon[5,6] function[6,10|6,9] delim[10,11] right-parenthesis[11,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[13,15]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: Colon[5,6] value=":"
    prelude[2]: Function[6,12] name="not" name[6,9]
      value: Delim[10,11] value="*"
    prelude[3]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
input:not(*) {
}

```

## prints {"mode":"copy"}: code

```
input:not(*) {}
```
