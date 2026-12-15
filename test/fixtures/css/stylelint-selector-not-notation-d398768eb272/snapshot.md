## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] ident[5,6] right-parenthesis[6,7] colon[7,8] function[8,12|8,11] right-parenthesis[12,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[14,16]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,7] name="not" name[1,4]
      value: Ident[5,6] value="a"
    prelude[2]: Colon[7,8] value=":"
    prelude[3]: Function[8,13] name="not" name[8,11]
    prelude[4]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
:not(a):not() {
}

```

## prints {"mode":"copy"}: code

```
:not(a):not() {}
```
