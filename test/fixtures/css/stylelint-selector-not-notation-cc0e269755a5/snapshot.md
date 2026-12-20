## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] ident[5,6] right-parenthesis[6,7] whitespace[7,8] left-curly-bracket[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[8,10]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,7] name="nOt" name[1,4]
      value: Ident[5,6] value="a"
    prelude[2]: Whitespace[7,8] value=" "
```

## prints {"mode":"beautify"}: code

```
:not(a) {
}

```

## prints {"mode":"copy"}: code

```
:nOt(a) {}
```
