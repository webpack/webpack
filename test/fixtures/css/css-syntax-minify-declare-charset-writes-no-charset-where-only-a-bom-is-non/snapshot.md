## tokenizes: tokens

```
ident[0,2] left-curly-bracket[2,3] ident[3,6] colon[6,7] number[7,8]integer right-curly-bracket[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: QualifiedRule[0,9] block[2,9]
    prelude: Ident[0,2] value="﻿a"
    declarations: Declaration[3,8] name="top" name[3,6] value[7,8]
      value: Number[7,8] value=0 integer value[7,8]
```

## prints {"mode":"beautify"}: code

```
﻿a {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a{top:0}
```

## prints {"mode":"minify","declareCharset":true}: code

```
a{top:0}
```

## prints {"mode":"copy"}: code

```
﻿a{top:0}
```
