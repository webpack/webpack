## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] delim[4,5] ident[5,7] right-parenthesis[7,8] whitespace[8,9] left-curly-bracket[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[9,11]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,8] name="is" name[1,3]
      value[0]: Delim[4,5] value="."
      value[1]: Ident[5,7] value="ab"
    prelude[2]: Whitespace[8,9] value=" "
```

## prints {"mode":"beautify"}: code

```
:is(.ab) {
}

```

## prints {"mode":"copy"}: code

```
:is(.ab) {}
```
