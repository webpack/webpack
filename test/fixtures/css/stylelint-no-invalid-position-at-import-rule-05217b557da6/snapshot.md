## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,17|9,16] semicolon[17,18] whitespace[18,19] ident[19,20] whitespace[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] whitespace[23,24] at-keyword[24,31|25,31] whitespace[31,32] string[32,41|33,40] semicolon[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules[0]: AtRule[0,17] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,17] value="foo.css" value[9,16]
  rules[1]: QualifiedRule[19,23] block[21,23]
    prelude[0]: Ident[19,20] value="a"
    prelude[1]: Whitespace[20,21] value=" "
  rules[2]: AtRule[24,41] name="import" name[25,31]
    prelude[0]: Whitespace[31,32] value=" "
    prelude[1]: String[32,41] value="bar.css" value[33,40]
```

## prints {"mode":"beautify"}: code

```
@import "foo.css";
a {
}
@import "bar.css";

```

## prints {"mode":"minify"}: code

```
@import "foo.css";a{}@import "bar.css";
```

## prints {"mode":"copy"}: code

```
@import 'foo.css';
a {}
@import 'bar.css';
```
