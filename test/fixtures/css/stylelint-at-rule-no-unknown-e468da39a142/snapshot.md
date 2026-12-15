## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,20|9,19] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: AtRule[0,20] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,20] value="custom.css" value[9,19]
```

## prints {"mode":"beautify"}: code

```
@import "custom.css";

```

## prints {"mode":"minify"}: code

```
@import "custom.css";
```

## prints {"mode":"copy"}: code

```
@import 'custom.css'
```
