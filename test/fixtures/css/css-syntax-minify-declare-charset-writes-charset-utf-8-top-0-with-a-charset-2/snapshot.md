## tokenizes: tokens

```
ident[0,1] at-keyword[1,9|2,9] whitespace[9,10] string[10,17|11,16] semicolon[17,18] delim[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,24] colon[24,25] number[25,26]integer right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[20,27]
    prelude[0]: Ident[0,1] value="﻿"
    prelude[1]: AtKeyword[1,9] value="charset" name[2,9]
    prelude[2]: Whitespace[9,10] value=" "
    prelude[3]: String[10,17] value="utf-8" value[11,16]
    prelude[4]: Semicolon[17,18] value=";"
    prelude[5]: Delim[18,19] value="."
    prelude[6]: Ident[19,20] value="中"
    declarations: Declaration[21,26] name="top" name[21,24] value[25,26]
      value: Number[25,26] value=0 integer value[25,26]
```

## prints {"mode":"beautify"}: code

```
﻿@charset "utf-8";.中 {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
.中{top:0}
```

## prints {"mode":"minify","declareCharset":true}: code

```
@charset "UTF-8";.中{top:0}
```

## prints {"mode":"copy"}: code

```
﻿@charset "utf-8";.中{top:0}
```
