## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,15|9,14] semicolon[15,16] whitespace[16,17] at-keyword[17,23|18,23] whitespace[23,24] left-curly-bracket[24,25] right-curly-bracket[25,26] semicolon[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules[0]: AtRule[0,15] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,15] value="x.css" value[9,14]
  rules[1]: AtRule[17,26] name="media" name[18,23] block[24,26]
    prelude: Whitespace[23,24] value=" "
```

## parses: errors

```
error[27,27]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
@import "x.css";
@media {
}

```

## prints {"mode":"minify"}: code

```
@import "x.css";
```

## prints {"mode":"copy"}: code

```
@import 'x.css'; @media {};
```
