## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] ident[14,18] whitespace[18,19] ident[19,22] whitespace[22,23] ident[23,24] whitespace[24,25] ident[25,26] whitespace[26,27] ident[27,31] right-parenthesis[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="color" name[2,7] value[8,32]
      value: Function[8,32] name="oklch" name[8,13]
        value[0]: Ident[14,18] value="from"
        value[1]: Whitespace[18,19] value=" "
        value[2]: Ident[19,22] value="red"
        value[3]: Whitespace[22,23] value=" "
        value[4]: Ident[23,24] value="l"
        value[5]: Whitespace[24,25] value=" "
        value[6]: Ident[25,26] value="c"
        value[7]: Whitespace[26,27] value=" "
        value[8]: Ident[27,31] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  color: oklch(from red l c none);
}

```

## prints {"mode":"minify"}: code

```
a{color:oklch(from red l c none)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{color:oklch(from red l c none)}
```

## prints {"mode":"copy"}: code

```
a{color:oklch(from red l c none)}
```
