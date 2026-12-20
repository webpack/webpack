## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,17|9,16] semicolon[17,18] whitespace[18,19] at-keyword[19,26|20,26] whitespace[26,27] string[27,36|28,35] semicolon[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules[0]: AtRule[0,17] name="foofoo" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,17] value="bar.css" value[9,16]
  rules[1]: AtRule[19,36] name="import" name[20,26]
    prelude[0]: Whitespace[26,27] value=" "
    prelude[1]: String[27,36] value="foo.css" value[28,35]
```

## prints {"mode":"beautify"}: code

```
@foofoo "bar.css";
@import "foo.css";

```

## prints {"mode":"minify"}: code

```
@foofoo "bar.css";@import "foo.css";
```

## prints {"mode":"copy"}: code

```
@foofoo 'bar.css';
@import 'foo.css';
```
