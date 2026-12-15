## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] comment[9,18|11,16|9,11]/* whitespace[18,19] string[19,26|20,25] semicolon[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: AtRule[0,26] name="charset" name[1,8]
    prelude[0]: Whitespace[8,9] value=" "
    prelude[1]: Whitespace[18,19] value=" "
    prelude[2]: String[19,26] value="utf-8" value[20,25]
```

## prints {"mode":"beautify"}: code

```
@charset /* foo */ "utf-8";

```

## prints {"mode":"copy"}: code

```
@charset /* foo */ "utf-8";
```
