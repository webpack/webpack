## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,6|2,5] ident[6,11] colon[11,12] ident[12,19] right-parenthesis[19,20] whitespace[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[21,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,20] name="has" name[2,5]
      value[0]: Ident[6,11] value="label"
      value[1]: Colon[11,12] value=":"
      value[2]: Ident[12,19] value="enabled"
    prelude[3]: Whitespace[20,21] value=" "
```

## prints {"mode":"beautify"}: code

```
a:has(label:enabled) {
}

```

## prints {"mode":"copy"}: code

```
a:has(label:enabled) {}
```
