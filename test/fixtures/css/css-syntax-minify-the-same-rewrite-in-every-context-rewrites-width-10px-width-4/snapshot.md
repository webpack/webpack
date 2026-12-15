## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] left-curly-bracket[24,25] delim[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,33] colon[33,34] dimension[34,38|34,36|36,38]integer semicolon[38,39] ident[39,44] colon[44,45] function[45,50|45,49] function[50,54|50,53] ident[54,57] right-parenthesis[57,58] delim[58,59] number[59,60]integer right-parenthesis[60,61] right-curly-bracket[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules: AtRule[0,63] name="supports" name[1,9] block[24,63]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,24] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Ident[19,23] value="grid"
    rules: QualifiedRule[25,62] block[27,62]
      prelude[0]: Delim[25,26] value="."
      prelude[1]: Ident[26,27] value="a"
      declarations[0]: Declaration[28,38] name="width" name[28,33] value[34,38]
        value: Dimension[34,38] name="px" value=10 integer name[36,38] value[34,36]
      declarations[1]: Declaration[39,61] name="width" name[39,44] value[45,61]
        value: Function[45,61] name="calc" name[45,49]
          value[0]: Function[50,58] name="var" name[50,53]
            value: Ident[54,57] value="--w"
          value[1]: Delim[58,59] value="*"
          value[2]: Number[59,60] value=2 integer value[59,60]
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) {
  .a {
    width: 10px;
    width: calc(var(--w) * 2);
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid){.a{width:10px;width:calc(var(--w)*2)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@supports(display:grid){.a{width:calc(var(--w)*2)}}
```

## prints {"mode":"copy"}: code

```
@supports (display:grid){.a{width:10px;width:calc(var(--w)*2)}}
```
