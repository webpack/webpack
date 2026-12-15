## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,18] whitespace[18,19] function[19,25|19,24] ident[25,32] whitespace[32,33] ident[33,38] right-parenthesis[38,39] whitespace[39,40] left-curly-bracket[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: AtRule[0,42] name="container" name[1,10] block[40,42]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,18] value="foo-bar"
    prelude[2]: Whitespace[18,19] value=" "
    prelude[3]: Function[19,39] name="style" name[19,24]
      value[0]: Ident[25,32] value="--cards"
      value[1]: Whitespace[32,33] value=" "
      value[2]: Ident[33,38] value="small"
    prelude[4]: Whitespace[39,40] value=" "
```

## prints {"mode":"beautify"}: code

```
@container foo-bar style(--cards small) {
}

```

## prints {"mode":"copy"}: code

```
@container foo-bar style(--cards small) {}
```
