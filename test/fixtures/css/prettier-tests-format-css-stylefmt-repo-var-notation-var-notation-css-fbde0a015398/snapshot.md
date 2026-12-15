## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] ident[6,12] colon[12,13] function[13,17|13,16] whitespace[17,22] ident[22,36] right-parenthesis[36,37] whitespace[37,38] number[38,39]integer whitespace[39,40] function[40,44|40,43] whitespace[44,47] ident[47,59] whitespace[59,60] right-parenthesis[60,61] whitespace[61,62] function[62,66|62,65] whitespace[66,67] ident[67,81] whitespace[81,82] right-parenthesis[82,83] semicolon[83,84] whitespace[84,85] right-curly-bracket[85,86] whitespace[86,87] end=87
```

## parses: tree

```
Stylesheet[0,87]
  rules: QualifiedRule[0,86] block[5,86]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[6,83] name="margin" name[6,12] value[13,83]
      value[0]: Function[13,37] name="var" name[13,16]
        value[0]: Whitespace[17,22] value="     "
        value[1]: Ident[22,36] value="--n-gutterSize"
      value[1]: Whitespace[37,38] value=" "
      value[2]: Number[38,39] value=0 integer value[38,39]
      value[3]: Whitespace[39,40] value=" "
      value[4]: Function[40,61] name="var" name[40,43]
        value[0]: Whitespace[44,47] value="   "
        value[1]: Ident[47,59] value="--gutterSize"
        value[2]: Whitespace[59,60] value=" "
      value[5]: Whitespace[61,62] value=" "
      value[6]: Function[62,83] name="var" name[62,65]
        value[0]: Whitespace[66,67] value=" "
        value[1]: Ident[67,81] value="--n-gutterSize"
        value[2]: Whitespace[81,82] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo {
  margin: var(--n-gutterSize) 0 var(--gutterSize) var(--n-gutterSize);
}

```

## prints {"mode":"minify"}: code

```
.foo{margin:var(--n-gutterSize)0 var(--gutterSize)var(--n-gutterSize)}
```

## prints {"mode":"copy"}: code

```
.foo {margin:var(     --n-gutterSize) 0 var(   --gutterSize ) var( --n-gutterSize );
}

```
