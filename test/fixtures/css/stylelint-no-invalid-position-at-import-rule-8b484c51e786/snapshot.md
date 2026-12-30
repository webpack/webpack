## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] whitespace[4,5] at-keyword[5,12|6,12] whitespace[12,13] string[13,22|14,21] semicolon[22,23] whitespace[23,24] at-keyword[24,31|25,31] whitespace[31,32] string[32,41|33,40] semicolon[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules[0]: QualifiedRule[0,4] block[2,4]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
  rules[1]: AtRule[5,22] name="import" name[6,12]
    prelude[0]: Whitespace[12,13] value=" "
    prelude[1]: String[13,22] value="foo.css" value[14,21]
  rules[2]: AtRule[24,41] name="import" name[25,31]
    prelude[0]: Whitespace[31,32] value=" "
    prelude[1]: String[32,41] value="bar.css" value[33,40]
```

## prints {"mode":"beautify"}: code

```
a {
}
@import "foo.css";
@import "bar.css";

```

## prints {"mode":"minify"}: code

```
a{}@import "foo.css";@import "bar.css";
```

## prints {"mode":"copy"}: code

```
a {}
@import 'foo.css';
@import 'bar.css';
```
