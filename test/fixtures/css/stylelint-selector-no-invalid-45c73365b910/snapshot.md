## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] ident[5,8] right-parenthesis[8,9] whitespace[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[10,12]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,9] name="dir" name[1,4]
      value: Ident[5,8] value="rtl"
    prelude[2]: Whitespace[9,10] value=" "
```

## prints {"mode":"beautify"}: code

```
:dir(rtl) {
}

```

## prints {"mode":"copy"}: code

```
:dir(rtl) {}
```
