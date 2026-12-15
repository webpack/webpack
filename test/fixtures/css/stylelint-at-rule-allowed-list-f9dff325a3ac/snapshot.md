## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,26|9,25] semicolon[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: AtRule[0,26] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,26] value="path/to/file.css" value[9,25]
```

## prints {"mode":"beautify"}: code

```
@import "path/to/file.css";

```

## prints {"mode":"minify"}: code

```
@import "path/to/file.css";
```

## prints {"mode":"copy"}: code

```
@import 'path/to/file.css';
```
