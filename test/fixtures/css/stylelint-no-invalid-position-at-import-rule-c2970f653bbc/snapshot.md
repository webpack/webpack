## tokenizes: tokens

```
comment[0,18|2,16|0,2]/* whitespace[18,19] at-keyword[19,26|20,26] whitespace[26,27] string[27,36|28,35] semicolon[36,37] end=37
```

## parses: tree

```
Stylesheet[18,37]
  rules: AtRule[19,36] name="import" name[20,26]
    prelude[0]: Whitespace[26,27] value=" "
    prelude[1]: String[27,36] value="foo.css" value[28,35]
```

## prints {"mode":"beautify"}: code

```
/* some comment */
@import "foo.css";

```

## prints {"mode":"minify"}: code

```
@import "foo.css";
```

## prints {"mode":"copy"}: code

```
/* some comment */
@import 'foo.css';
```
