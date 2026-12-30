## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] whitespace[4,5] at-keyword[5,12|6,12] whitespace[12,13] string[13,22|14,21] semicolon[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules[0]: QualifiedRule[0,4] block[2,4]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
  rules[1]: AtRule[5,22] name="import" name[6,12]
    prelude[0]: Whitespace[12,13] value=" "
    prelude[1]: String[13,22] value="foo.css" value[14,21]
```

## prints {"mode":"beautify"}: code

```
a {
}
@import "foo.css";

```

## prints {"mode":"minify"}: code

```
a{}@import "foo.css";
```

## prints {"mode":"copy"}: code

```
a {}
@import 'foo.css';
```
