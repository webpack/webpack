## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] left-curly-bracket[14,15] at-keyword[15,23|16,23] right-curly-bracket[23,24] whitespace[24,26] at-keyword[26,34|27,34] whitespace[34,35] string[35,42|36,41] whitespace[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules[0]: AtRule[0,24] name="media" name[1,6] block[14,24]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    rules: AtRule[15,23] name="content" name[16,23]
  rules[1]: AtRule[26,43] name="charset" name[27,34]
    prelude[0]: Whitespace[34,35] value=" "
    prelude[1]: String[35,42] value="UTF-8" value[36,41]
    prelude[2]: Whitespace[42,43] value="\n"
```

## prints {"mode":"beautify"}: code

```
@media screen {
  @content;
}

@charset "UTF-8";

```

## prints {"mode":"minify"}: code

```
@media screen{@content}
```

## prints {"mode":"copy"}: code

```
@media screen {@content}

@charset "UTF-8"

```
