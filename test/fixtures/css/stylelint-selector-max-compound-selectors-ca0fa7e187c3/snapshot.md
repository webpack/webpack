## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] whitespace[5,6] ident[6,7] whitespace[7,8] ident[8,9] whitespace[9,10] right-parenthesis[10,11] whitespace[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[12,14]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,11] name="not" name[1,4]
      value[0]: Whitespace[5,6] value=" "
      value[1]: Ident[6,7] value="a"
      value[2]: Whitespace[7,8] value=" "
      value[3]: Ident[8,9] value="b"
      value[4]: Whitespace[9,10] value=" "
    prelude[2]: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
:not(a b) {
}

```

## prints {"mode":"copy"}: code

```
:not( a b ) {}
```
