## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] function[11,24|11,23] ident[24,29] colon[29,30] ident[30,33] right-parenthesis[33,34] whitespace[34,35] ident[35,38] whitespace[38,39] function[39,45|39,44] ident[45,48] colon[48,49] whitespace[49,50] number[50,51]integer right-parenthesis[51,52] left-curly-bracket[52,53] ident[53,54] left-curly-bracket[54,55] ident[55,56] colon[56,57] number[57,58]integer right-curly-bracket[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: AtRule[0,60] name="container" name[1,10] block[52,60]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Function[11,34] name="scroll-state" name[11,23]
      value[0]: Ident[24,29] value="stuck"
      value[1]: Colon[29,30] value=":"
      value[2]: Ident[30,33] value="top"
    prelude[2]: Whitespace[34,35] value=" "
    prelude[3]: Ident[35,38] value="and"
    prelude[4]: Whitespace[38,39] value=" "
    prelude[5]: Function[39,52] name="style" name[39,44]
      value[0]: Ident[45,48] value="--x"
      value[1]: Colon[48,49] value=":"
      value[2]: Whitespace[49,50] value=" "
      value[3]: Number[50,51] value=1 integer value[50,51]
    rules: QualifiedRule[53,59] block[54,59]
      prelude: Ident[53,54] value="a"
      declarations: Declaration[55,58] name="x" name[55,56] value[57,58]
        value: Number[57,58] value=1 integer value[57,58]
```

## prints {"mode":"beautify"}: code

```
@container scroll-state(stuck:top) and style(--x: 1) {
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
@container scroll-state(stuck:top) and style(--x: 1){a{x:1}}
```
