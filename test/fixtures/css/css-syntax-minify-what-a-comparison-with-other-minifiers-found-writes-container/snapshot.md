## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] function[11,24|11,23] ident[24,29] whitespace[29,30] colon[30,31] whitespace[31,32] ident[32,35] right-parenthesis[35,36] whitespace[36,37] ident[37,40] whitespace[40,41] function[41,47|41,46] ident[47,50] colon[50,51] whitespace[51,52] number[52,53]integer right-parenthesis[53,54] left-curly-bracket[54,55] ident[55,56] left-curly-bracket[56,57] ident[57,58] colon[58,59] number[59,60]integer right-curly-bracket[60,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules: AtRule[0,62] name="container" name[1,10] block[54,62]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Function[11,36] name="scroll-state" name[11,23]
      value[0]: Ident[24,29] value="stuck"
      value[1]: Whitespace[29,30] value=" "
      value[2]: Colon[30,31] value=":"
      value[3]: Whitespace[31,32] value=" "
      value[4]: Ident[32,35] value="top"
    prelude[2]: Whitespace[36,37] value=" "
    prelude[3]: Ident[37,40] value="and"
    prelude[4]: Whitespace[40,41] value=" "
    prelude[5]: Function[41,54] name="style" name[41,46]
      value[0]: Ident[47,50] value="--x"
      value[1]: Colon[50,51] value=":"
      value[2]: Whitespace[51,52] value=" "
      value[3]: Number[52,53] value=1 integer value[52,53]
    rules: QualifiedRule[55,61] block[56,61]
      prelude: Ident[55,56] value="a"
      declarations: Declaration[57,60] name="x" name[57,58] value[59,60]
        value: Number[59,60] value=1 integer value[59,60]
```

## prints {"mode":"beautify"}: code

```
@container scroll-state(stuck : top) and style(--x: 1) {
  a {
    x: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@container scroll-state(stuck:top) and style(--x: 1){a{x:1}}
```

## prints {"mode":"copy"}: code

```
@container scroll-state(stuck : top) and style(--x: 1){a{x:1}}
```
