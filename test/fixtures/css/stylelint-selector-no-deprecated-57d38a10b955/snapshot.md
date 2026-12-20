## tokenizes: tokens

```
colon[0,1] colon[1,2] function[2,7|2,6] ident[7,14] right-parenthesis[14,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[16,18]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,15] name="part" name[2,6]
      value: Ident[7,14] value="acronym"
    prelude[3]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
::part(acronym) {
}

```

## prints {"mode":"copy"}: code

```
::part(acronym) {}
```
