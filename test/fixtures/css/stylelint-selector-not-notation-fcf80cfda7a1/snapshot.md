## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] comma[5,6] whitespace[6,7] ident[7,8] right-parenthesis[8,9] whitespace[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[10,12]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,9] name="not" name[1,4]
      value[0]: Comma[5,6] value=","
      value[1]: Whitespace[6,7] value=" "
      value[2]: Ident[7,8] value="a"
    prelude[2]: Whitespace[9,10] value=" "
```

## prints {"mode":"beautify"}: code

```
:not(, a) {
}

```

## prints {"mode":"copy"}: code

```
:not(, a) {}
```
