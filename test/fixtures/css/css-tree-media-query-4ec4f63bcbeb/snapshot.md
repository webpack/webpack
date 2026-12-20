## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] function[7,11|7,10] number[11,12]integer whitespace[12,13] number[13,14]integer right-parenthesis[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: AtRule[0,17] name="media" name[1,6] block[15,17]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Function[7,15] name="foo" name[7,10]
      value[0]: Number[11,12] value=1 integer value[11,12]
      value[1]: Whitespace[12,13] value=" "
      value[2]: Number[13,14] value=2 integer value[13,14]
```

## prints {"mode":"beautify"}: code

```
@media foo(1 2) {
}

```

## prints {"mode":"copy"}: code

```
@media foo(1 2){}
```
