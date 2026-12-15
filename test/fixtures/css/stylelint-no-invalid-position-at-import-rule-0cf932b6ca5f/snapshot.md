## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,17|9,16] semicolon[17,18] whitespace[18,19] ident[19,20] whitespace[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules[0]: AtRule[0,17] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,17] value="foo.css" value[9,16]
  rules[1]: QualifiedRule[19,23] block[21,23]
    prelude[0]: Ident[19,20] value="a"
    prelude[1]: Whitespace[20,21] value=" "
```

## prints {"mode":"beautify"}: code

```
@import "foo.css";
a {
}

```

## prints {"mode":"minify"}: code

```
@import "foo.css";
```

## prints {"mode":"copy"}: code

```
@import 'foo.css';
a {}
```
