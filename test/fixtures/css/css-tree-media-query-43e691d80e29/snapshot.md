## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] function[7,11|7,10] right-parenthesis[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: AtRule[0,14] name="media" name[1,6] block[12,14]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Function[7,12] name="foo" name[7,10]
```

## prints {"mode":"beautify"}: code

```
@media foo() {
}

```

## prints {"mode":"copy"}: code

```
@media foo(){}
```
