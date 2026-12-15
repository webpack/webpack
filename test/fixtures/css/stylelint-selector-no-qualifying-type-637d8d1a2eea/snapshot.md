## tokenizes: tokens

```
ident[0,1] delim[1,2] ident[2,7] colon[7,8] function[8,12|8,11] comma[12,13] right-parenthesis[13,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[15,17]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Delim[1,2] value="."
    prelude[2]: Ident[2,7] value="class"
    prelude[3]: Colon[7,8] value=":"
    prelude[4]: Function[8,14] name="has" name[8,11]
      value: Comma[12,13] value=","
    prelude[5]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
a.class:has(,) {
}

```

## prints {"mode":"copy"}: code

```
a.class:has(,) {}
```
