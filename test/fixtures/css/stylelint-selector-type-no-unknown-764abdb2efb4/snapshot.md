## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] colon[5,6] colon[6,7] ident[7,17] right-parenthesis[17,18] whitespace[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[19,21]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,18] name="not" name[1,4]
      value[0]: Colon[5,6] value=":"
      value[1]: Colon[6,7] value=":"
      value[2]: Ident[7,17] value="first-line"
    prelude[2]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
:not(::first-line) {
}

```

## prints {"mode":"copy"}: code

```
:not(::first-line) {}
```
