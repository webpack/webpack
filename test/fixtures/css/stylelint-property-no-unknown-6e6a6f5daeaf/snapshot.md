## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,28] colon[28,29] whitespace[29,30] left-curly-bracket[30,31] whitespace[31,32] ident[32,36] colon[36,37] whitespace[37,38] ident[38,42] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[5,47]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,46] name="--custom-property-set" name[7,28] value[30,45]
      value: SimpleBlock[30,45] value="{"
        value[0]: Whitespace[31,32] value=" "
        value[1]: Ident[32,36] value="colr"
        value[2]: Colon[36,37] value=":"
        value[3]: Whitespace[37,38] value=" "
        value[4]: Ident[38,42] value="blue"
        value[5]: Semicolon[42,43] value=";"
        value[6]: Whitespace[43,44] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo {
  --custom-property-set: {
    colr: blue;
  };
}

```

## prints {"mode":"minify"}: code

```
.foo{--custom-property-set:{colr: blue;}}
```

## prints {"mode":"copy"}: code

```
.foo { --custom-property-set: { colr: blue; } }
```
