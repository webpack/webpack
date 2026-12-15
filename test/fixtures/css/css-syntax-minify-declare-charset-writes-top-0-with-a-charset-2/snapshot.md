## tokenizes: tokens

```
ident[0,1] delim[1,2] ident[2,3] left-curly-bracket[3,4] ident[4,7] colon[7,8] number[8,9]integer right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[3,10]
    prelude[0]: Ident[0,1] value="﻿"
    prelude[1]: Delim[1,2] value="."
    prelude[2]: Ident[2,3] value="中"
    declarations: Declaration[4,9] name="top" name[4,7] value[8,9]
      value: Number[8,9] value=0 integer value[8,9]
```

## prints {"mode":"beautify"}: code

```
﻿.中 {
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
﻿.中{top:0}
```
