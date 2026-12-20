## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] whitespace[17,19] at-keyword[19,26|20,26] whitespace[26,27] string[27,34|28,33] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules[0]: AtRule[0,17] name="keyframes" name[1,10] block[15,17]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
  rules[1]: AtRule[19,34] name="import" name[20,26]
    prelude[0]: Whitespace[26,27] value=" "
    prelude[1]: String[27,34] value="x.css" value[28,33]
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
