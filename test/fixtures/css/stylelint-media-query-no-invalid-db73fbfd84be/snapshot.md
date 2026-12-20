## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] function[7,13|7,12] ident[13,20] delim[20,21] ident[21,23] right-parenthesis[23,24] whitespace[24,25] left-curly-bracket[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: AtRule[0,27] name="media" name[1,6] block[25,27]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Function[7,24] name="theme" name[7,12]
      value[0]: Ident[13,20] value="screens"
      value[1]: Delim[20,21] value="."
      value[2]: Ident[21,23] value="md"
    prelude[2]: Whitespace[24,25] value=" "
```

## prints {"mode":"beautify"}: code

```
@media theme(screens.md) {
}

```

## prints {"mode":"copy"}: code

```
@media theme(screens.md) {}
```
