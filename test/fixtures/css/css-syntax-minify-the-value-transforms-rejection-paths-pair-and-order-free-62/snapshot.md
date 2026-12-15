## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,16] colon[16,17] number[17,18]integer semicolon[18,19] ident[19,36] colon[36,37] number[37,38]integer semicolon[38,39] ident[39,51] colon[51,52] function[52,56|52,55] ident[56,59] right-parenthesis[59,60] semicolon[60,61] ident[61,76] colon[76,77] number[77,78]integer right-curly-bracket[78,79] end=79
```

## parses: tree

```
Stylesheet[0,79]
  rules: QualifiedRule[0,79] block[1,79]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,18] name="grid-row-start" name[2,16] value[17,18]
      value: Number[17,18] value=1 integer value[17,18]
    declarations[1]: Declaration[19,38] name="grid-column-start" name[19,36] value[37,38]
      value: Number[37,38] value=2 integer value[37,38]
    declarations[2]: Declaration[39,60] name="grid-row-end" name[39,51] value[52,60]
      value: Function[52,60] name="var" name[52,55]
        value: Ident[56,59] value="--x"
    declarations[3]: Declaration[61,78] name="grid-column-end" name[61,76] value[77,78]
      value: Number[77,78] value=4 integer value[77,78]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row-start: 1;
  grid-column-start: 2;
  grid-row-end: var(--x);
  grid-column-end: 4;
}

```

## prints {"mode":"minify"}: code

```
a{grid-row-start:1;grid-column:2/4;grid-row-end:var(--x)}
```

## prints {"mode":"copy"}: code

```
a{grid-row-start:1;grid-column-start:2;grid-row-end:var(--x);grid-column-end:4}
```
