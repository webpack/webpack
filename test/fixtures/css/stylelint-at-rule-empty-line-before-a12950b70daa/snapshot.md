## tokenizes: tokens

```
whitespace[0,7] at-keyword[7,14|8,14] whitespace[14,15] string[15,22|16,21] semicolon[22,23] whitespace[23,31] at-keyword[31,38|32,38] whitespace[38,39] string[39,46|40,45] semicolon[46,47] whitespace[47,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules[0]: AtRule[7,22] name="import" name[8,14]
    prelude[0]: Whitespace[14,15] value=" "
    prelude[1]: String[15,22] value="x.css" value[16,21]
  rules[1]: AtRule[31,46] name="import" name[32,38]
    prelude[0]: Whitespace[38,39] value=" "
    prelude[1]: String[39,46] value="y.css" value[40,45]
```

## prints {"mode":"beautify"}: code

```
@import "x.css";

@import "y.css";

```

## prints {"mode":"minify"}: code

```
@import "x.css";@import "y.css";
```

## prints {"mode":"copy"}: code

```

      @import 'x.css';

      @import 'y.css';
    
```
