## tokenizes: tokens

```
ident[0,1] whitespace[1,2] ident[2,3] colon[3,4] function[4,8|4,7] ident[8,9] right-parenthesis[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[10,12]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Ident[2,3] value="b"
    prelude[3]: Colon[3,4] value=":"
    prelude[4]: Function[4,10] name="not" name[4,7]
      value: Ident[8,9] value="x"
```

## prints {"mode":"beautify"}: code

```
a b:not(x) {
}

```

## prints {"mode":"copy"}: code

```
a b:not(x){}
```
