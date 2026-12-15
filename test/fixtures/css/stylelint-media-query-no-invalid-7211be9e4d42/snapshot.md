## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] function[7,11|7,10] ident[11,16] right-parenthesis[16,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: AtRule[0,20] name="media" name[1,6] block[18,20]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Function[7,17] name="var" name[7,10]
      value: Ident[11,16] value="--foo"
    prelude[2]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
@media var(--foo) {
}

```

## prints {"mode":"copy"}: code

```
@media var(--foo) {}
```
