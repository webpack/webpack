## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] whitespace[18,19] function[19,23|19,22] ident[23,28] right-parenthesis[28,29] right-parenthesis[29,30] whitespace[30,31] left-curly-bracket[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: AtRule[0,33] name="media" name[1,6] block[31,33]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,30] value="("
      value[0]: Ident[8,17] value="min-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Whitespace[18,19] value=" "
      value[3]: Function[19,29] name="var" name[19,22]
        value: Ident[23,28] value="--foo"
    prelude[2]: Whitespace[30,31] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (min-width: var(--foo)) {
}

```

## prints {"mode":"copy"}: code

```
@media (min-width: var(--foo)) {}
```
