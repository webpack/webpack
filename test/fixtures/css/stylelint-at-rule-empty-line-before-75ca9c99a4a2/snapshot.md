## tokenizes: tokens

```
whitespace[0,7] at-keyword[7,14|8,14] whitespace[14,15] string[15,22|16,21] semicolon[22,23] whitespace[23,31] at-keyword[31,37|32,37] whitespace[37,38] left-curly-bracket[38,39] right-curly-bracket[39,40] semicolon[40,41] whitespace[41,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules[0]: AtRule[7,22] name="import" name[8,14]
    prelude[0]: Whitespace[14,15] value=" "
    prelude[1]: String[15,22] value="x.css" value[16,21]
  rules[1]: AtRule[31,40] name="media" name[32,37] block[38,40]
    prelude: Whitespace[37,38] value=" "
```

## parses: errors

```
error[46,46]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
@import "x.css";

@media {
}

```

## prints {"mode":"minify"}: code

```
@import "x.css";
```

## prints {"mode":"copy"}: code

```

      @import 'x.css';

      @media {};
    
```
