## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] ident[12,17] colon[17,18] function[18,24|18,23] ident[24,28] whitespace[28,29] ident[29,32] whitespace[32,33] ident[33,34] whitespace[34,35] ident[35,36] whitespace[36,37] ident[37,38] right-parenthesis[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[1,40]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    declarations[1]: Declaration[12,39] name="color" name[12,17] value[18,39]
      value: Function[18,39] name="oklch" name[18,23]
        value[0]: Ident[24,28] value="from"
        value[1]: Whitespace[28,29] value=" "
        value[2]: Ident[29,32] value="red"
        value[3]: Whitespace[32,33] value=" "
        value[4]: Ident[33,34] value="l"
        value[5]: Whitespace[34,35] value=" "
        value[6]: Ident[35,36] value="c"
        value[7]: Whitespace[36,37] value=" "
        value[8]: Ident[37,38] value="h"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  color: oklch(from red l c h);
}

```

## prints {"mode":"minify"}: code

```
a{color:red;color:oklch(from red l c h)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{color:red;color:oklch(from red l c h)}
```

## prints {"mode":"copy"}: code

```
a{color:red;color:oklch(from red l c h)}
```
