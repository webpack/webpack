## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] function[10,19|10,18] delim[19,20] ident[20,27] right-parenthesis[27,28] whitespace[28,29] left-curly-bracket[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: AtRule[0,31] name="supports" name[1,9] block[29,31]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Function[10,28] name="selector" name[10,18]
      value[0]: Delim[19,20] value="."
      value[1]: Ident[20,27] value="example"
    prelude[2]: Whitespace[28,29] value=" "
```

## prints {"mode":"beautify"}: code

```
@supports selector(.example) {
}

```

## prints {"mode":"copy"}: code

```
@supports selector(.example) {}
```
