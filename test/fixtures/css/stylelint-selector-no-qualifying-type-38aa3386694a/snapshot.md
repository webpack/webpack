## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] ident[5,6] right-parenthesis[6,7] whitespace[7,8] left-curly-bracket[8,9] whitespace[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[8,11]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,7] name="not" name[1,4]
      value: Ident[5,6] value="p"
    prelude[2]: Whitespace[7,8] value=" "
```

## prints {"mode":"beautify"}: code

```
:not(p) {
}

```

## prints {"mode":"copy"}: code

```
:not(p) { }
```
