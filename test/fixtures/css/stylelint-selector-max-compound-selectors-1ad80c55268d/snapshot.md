## tokenizes: tokens

```
ident[0,1] whitespace[1,2] delim[2,3] whitespace[3,4] ident[4,5] whitespace[5,6] delim[6,7] whitespace[7,8] ident[8,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,15] colon[15,16] whitespace[16,17] number[17,18]integer semicolon[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[10,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Delim[2,3] value="~"
    prelude[3]: Whitespace[3,4] value=" "
    prelude[4]: Ident[4,5] value="h"
    prelude[5]: Whitespace[5,6] value=" "
    prelude[6]: Delim[6,7] value="+"
    prelude[7]: Whitespace[7,8] value=" "
    prelude[8]: Ident[8,9] value="d"
    prelude[9]: Whitespace[9,10] value=" "
    declarations: Declaration[12,18] name="top" name[12,15] value[17,18]
      value: Number[17,18] value=0 integer value[17,18]
```

## prints {"mode":"beautify"}: code

```
a ~ h + d {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a~h+d{top:0}
```

## prints {"mode":"copy"}: code

```
a ~ h + d { top: 0; }
```
