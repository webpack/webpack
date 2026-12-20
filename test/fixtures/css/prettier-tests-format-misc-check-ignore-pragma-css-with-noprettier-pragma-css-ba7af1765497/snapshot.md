## tokenizes: tokens

```
comment[0,18|2,16|0,2]/* whitespace[18,20] delim[20,21] ident[21,26] whitespace[26,27] left-curly-bracket[27,28] whitespace[28,32] ident[32,39] colon[39,40] whitespace[40,41] ident[41,45] semicolon[45,46] whitespace[46,50] right-curly-bracket[50,51] whitespace[51,52] end=52
```

## parses: tree

```
Stylesheet[18,52]
  rules: QualifiedRule[20,51] block[27,51]
    prelude[0]: Delim[20,21] value="."
    prelude[1]: Ident[21,26] value="class"
    prelude[2]: Whitespace[26,27] value=" "
    declarations: Declaration[32,45] name="display" name[32,39] value[41,45]
      value: Ident[41,45] value="none"
```

## prints {"mode":"beautify"}: code

```
/** @noprettier */

.class {
  display: none;
}

```

## prints {"mode":"minify"}: code

```
.class{display:none}
```

## prints {"mode":"copy"}: code

```
/** @noprettier */

.class {    display: none;    }

```
