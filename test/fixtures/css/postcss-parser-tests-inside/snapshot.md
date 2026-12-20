## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] at-keyword[4,11|5,11] whitespace[11,12] string[12,19|13,18] whitespace[19,20] right-curly-bracket[20,21] whitespace[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,21] block[2,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[4,20] name="import" name[5,11]
      prelude[0]: Whitespace[11,12] value=" "
      prelude[1]: String[12,19] value="a.css" value[13,18]
      prelude[2]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  @import "a.css";
}

```

## prints {"mode":"minify"}: code

```
a{@import "a.css"}
```

## prints {"mode":"copy"}: code

```
a { @import "a.css" }

```
