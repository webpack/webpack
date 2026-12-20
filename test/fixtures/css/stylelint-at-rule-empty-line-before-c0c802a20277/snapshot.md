## tokenizes: tokens

```
whitespace[0,7] at-keyword[7,14|8,14] whitespace[14,15] string[15,22|16,21] semicolon[22,23] whitespace[23,30] at-keyword[30,37|31,37] whitespace[37,38] string[38,45|39,44] semicolon[45,46] whitespace[46,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules[0]: AtRule[7,22] name="import" name[8,14]
    prelude[0]: Whitespace[14,15] value=" "
    prelude[1]: String[15,22] value="x.css" value[16,21]
  rules[1]: AtRule[30,45] name="import" name[31,37]
    prelude[0]: Whitespace[37,38] value=" "
    prelude[1]: String[38,45] value="y.css" value[39,44]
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
