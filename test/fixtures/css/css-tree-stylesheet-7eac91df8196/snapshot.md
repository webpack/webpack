## tokenizes: tokens

```
ident[0,1] at-keyword[1,3|2,3] semicolon[3,4] end=4
```

## parses: tree

```
Stylesheet[0,4]
```

## parses: errors

```
error[4,4]:eof-in-qualified-rule
```

## prints {"mode":"minify"}: code

```
@a;
```

## prints {"mode":"copy"}: code

```
﻿@a;
```
