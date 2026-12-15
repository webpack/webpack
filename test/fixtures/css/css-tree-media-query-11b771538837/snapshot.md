## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] function[7,11|7,10] right-parenthesis[11,12] whitespace[12,13] ident[13,16] whitespace[16,17] left-parenthesis[17,18] right-parenthesis[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: AtRule[0,21] name="media" name[1,6] block[19,21]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Function[7,12] name="foo" name[7,10]
    prelude[2]: Whitespace[12,13] value=" "
    prelude[3]: Ident[13,16] value="and"
    prelude[4]: Whitespace[16,17] value=" "
    prelude[5]: SimpleBlock[17,19] value="("
```

## prints {"mode":"beautify"}: code

```
@media foo() and () {
}

```

## prints {"mode":"copy"}: code

```
@media foo() and (){}
```
