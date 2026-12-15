## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,22] whitespace[22,23] url[23,56|27,55] whitespace[56,57] function[57,60|57,59] number[60,63]integer whitespace[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules: QualifiedRule[0,64] block[1,64]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,64] name="background" name[2,12] value[13,64]
      value[0]: Ident[13,22] value="no-repeat"
      value[1]: Whitespace[22,23] value=" "
      value[2]: Url[23,56] value="https://example.com/)).jpg" value[27,55]
      value[3]: Whitespace[56,57] value=" "
      value[4]: Function[57,64] name="fn" name[57,59]
        value[0]: Number[60,63] value=123 integer value[60,63]
        value[1]: Whitespace[63,64] value="\n"
```

## prints {"mode":"beautify"}: code

```
a {
  background: no-repeat url(https://example.com/\)\).jpg) fn(123);
}

```

## prints {"mode":"minify"}: code

```
a{background:no-repeat url(https://example.com/\)\).jpg)fn(123)}
```

## prints {"mode":"copy"}: code

```
a{background:no-repeat url(https://example.com/\)\).jpg) fn(123

```
