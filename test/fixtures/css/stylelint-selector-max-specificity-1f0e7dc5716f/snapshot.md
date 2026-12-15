## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] delim[5,6] ident[6,7] right-parenthesis[7,8] whitespace[8,9] left-curly-bracket[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[9,11]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,8] name="not" name[1,4]
      value[0]: Delim[5,6] value="."
      value[1]: Ident[6,7] value="b"
    prelude[2]: Whitespace[8,9] value=" "
```

## prints {"mode":"beautify"}: code

```
:not(.b) {
}

```

## prints {"mode":"copy"}: code

```
:not(.b) {}
```
