## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] ident[8,11] right-parenthesis[11,12] semicolon[12,13] ident[13,14] colon[14,15] function[15,20|15,19] dimension[20,23|20,21|21,23]integer whitespace[23,24] delim[24,25] whitespace[25,26] function[26,30|26,29] ident[30,49] right-parenthesis[49,50] right-parenthesis[50,51] semicolon[51,52] ident[52,53] colon[53,54] number[54,55]integer right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[1,56]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,12] name="a" name[2,3] value[4,12]
      value: Function[4,12] name="var" name[4,7]
        value: Ident[8,11] value="--x"
    declarations[1]: Declaration[13,51] name="b" name[13,14] value[15,51]
      value: Function[15,51] name="calc" name[15,19]
        value[0]: Dimension[20,23] name="px" value=1 integer name[21,23] value[20,21]
        value[1]: Whitespace[23,24] value=" "
        value[2]: Delim[24,25] value="+"
        value[3]: Whitespace[25,26] value=" "
        value[4]: Function[26,50] name="env" name[26,29]
          value: Ident[30,49] value="safe-area-inset-top"
    declarations[2]: Declaration[52,55] name="c" name[52,53] value[54,55]
      value: Number[54,55] value=0 integer value[54,55]
```

## prints {"mode":"beautify"}: code

```
a {
  a: var(--x);
  b: calc(1px + env(safe-area-inset-top));
  c: 0;
}

```

## prints {"mode":"minify"}: code

```
a{a:var(--x);b:calc(1px + env(safe-area-inset-top));c:0}
```

## prints {"mode":"copy"}: code

```
a{a:var(--x);b:calc(1px + env(safe-area-inset-top));c:0}
```
