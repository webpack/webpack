## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,9] semicolon[9,10] whitespace[10,11] at-keyword[11,17|12,17] at-keyword[17,26|18,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules[0]: AtRule[0,9] name="media" name[1,6]
    prelude[0]: Whitespace[6,7] value="\n"
    prelude[1]: Ident[7,9] value=" "
  rules[1]: AtRule[11,26] name="media" name[12,17]
    prelude: AtKeyword[17,26] value="import " name[18,26]
```

## prints {"mode":"beautify"}: code

```
@media \ ;
@media @import\ ;

```

## prints {"mode":"minify"}: code

```
@media \ ;@media@import\ ;
```

## prints {"mode":"copy"}: code

```
@media
\ ;
@media@import\ 
```
