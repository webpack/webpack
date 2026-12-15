## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,11] colon[11,12] number[12,13]integer right-parenthesis[13,14] whitespace[14,15] delim[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: AtRule[0,16] name="media" name[1,6]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value[0]: Ident[8,11] value="foo"
      value[1]: Colon[11,12] value=":"
      value[2]: Number[12,13] value=1 integer value[12,13]
    prelude[2]: Whitespace[14,15] value=" "
    prelude[3]: Delim[15,16] value="~"
```

## prints {"mode":"beautify"}: code

```
@media (foo:1) ~;

```

## prints {"mode":"copy"}: code

```
@media (foo:1) ~
```

## prints {"mode":"minify"}: code

```
@media (foo:1) ~;
```
