## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] right-parenthesis[5,6] whitespace[6,7] left-curly-bracket[7,8] right-curly-bracket[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: QualifiedRule[0,9] block[7,9]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,6] name="not" name[1,4]
    prelude[2]: Whitespace[6,7] value=" "
```

## prints {"mode":"beautify"}: code

```
:not() {
}

```

## prints {"mode":"copy"}: code

```
:not() {}
```
