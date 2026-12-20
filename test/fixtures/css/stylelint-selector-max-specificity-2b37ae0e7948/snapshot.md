## tokenizes: tokens

```
colon[0,1] function[1,7|1,6] delim[7,8] ident[8,10] whitespace[10,11] delim[11,12] ident[12,14] right-parenthesis[14,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[16,18]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,15] name="where" name[1,6]
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,10] value="ab"
      value[2]: Whitespace[10,11] value=" "
      value[3]: Delim[11,12] value="."
      value[4]: Ident[12,14] value="ab"
    prelude[2]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
:where(.ab .ab) {
}

```

## prints {"mode":"copy"}: code

```
:where(.ab .ab) {}
```
