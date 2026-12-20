## tokenizes: tokens

```
colon[0,1] colon[1,2] function[2,12|2,11] ident[12,15] right-parenthesis[15,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[17,19]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,16] name="highlight" name[2,11]
      value: Ident[12,15] value="bar"
    prelude[3]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
::highlight(bar) {
}

```

## prints {"mode":"copy"}: code

```
::highlight(bar) {}
```
