## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] colon[5,6] ident[6,16] right-parenthesis[16,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[18,20]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,17] name="not" name[1,4]
      value[0]: Colon[5,6] value=":"
      value[1]: Ident[6,16] value="first-line"
    prelude[2]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
:not(:first-line) {
}

```

## prints {"mode":"copy"}: code

```
:not(:first-line) {}
```
