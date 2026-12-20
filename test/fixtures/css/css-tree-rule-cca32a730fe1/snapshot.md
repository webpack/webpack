## tokenizes: tokens

```
delim[0,1] ident[1,4] comma[4,5] whitespace[5,6] ident[6,7] colon[7,8] function[8,12|8,11] ident[12,13] whitespace[13,14] delim[14,15] whitespace[15,16] ident[16,17] right-parenthesis[17,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,21] ident[21,24] colon[24,25] whitespace[25,26] number[26,27]integer semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[19,30]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Comma[4,5] value=","
    prelude[3]: Whitespace[5,6] value=" "
    prelude[4]: Ident[6,7] value="a"
    prelude[5]: Colon[7,8] value=":"
    prelude[6]: Function[8,18] name="not" name[8,11]
      value[0]: Ident[12,13] value="a"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Delim[14,15] value="="
      value[3]: Whitespace[15,16] value=" "
      value[4]: Ident[16,17] value="b"
    prelude[7]: Whitespace[18,19] value=" "
    declarations: Declaration[21,27] name="foo" name[21,24] value[26,27]
      value: Number[26,27] value=1 integer value[26,27]
```

## prints {"mode":"beautify"}: code

```
.foo,
a:not(a = b) {
  foo: 1;
}

```

## prints {"mode":"minify"}: code

```
.foo,a:not(a = b){foo:1}
```

## prints {"mode":"copy"}: code

```
.foo, a:not(a = b) { foo: 1; }
```
