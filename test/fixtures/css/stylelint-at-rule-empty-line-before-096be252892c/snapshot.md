## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] whitespace[17,18] at-keyword[18,25|19,25] whitespace[25,26] string[26,33|27,32] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules[0]: AtRule[0,17] name="keyframes" name[1,10] block[15,17]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
  rules[1]: AtRule[18,33] name="import" name[19,25]
    prelude[0]: Whitespace[25,26] value=" "
    prelude[1]: String[26,33] value="x.css" value[27,32]
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
}
@import "x.css";

```

## prints {"mode":"minify"}: code

```
@keyframes foo{}@import "x.css";
```

## prints {"mode":"copy"}: code

```
@keyframes foo {}
@import 'x.css'
```
