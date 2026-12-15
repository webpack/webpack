## tokenizes: tokens

```
whitespace[0,7] at-keyword[7,17|8,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] whitespace[20,28] at-keyword[28,46|29,46] left-parenthesis[46,47] right-parenthesis[47,48] semicolon[48,49] whitespace[49,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules[0]: AtRule[7,20] name="keyframes" name[8,17] block[18,20]
    prelude: Whitespace[17,18] value=" "
  rules[1]: AtRule[28,48] name="someelement-mixin" name[29,46]
    prelude: SimpleBlock[46,48] value="("
```

## prints {"mode":"beautify"}: code

```
@keyframes {
}

@someelement-mixin ();

```

## prints {"mode":"minify"}: code

```
@keyframes{}@someelement-mixin ();
```

## prints {"mode":"copy"}: code

```

      @keyframes {}

      @someelement-mixin();
    
```
