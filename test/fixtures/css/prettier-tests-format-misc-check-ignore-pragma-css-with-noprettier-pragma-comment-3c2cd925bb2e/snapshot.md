## tokenizes: tokens

```
comment[0,42|2,40|0,2]/* whitespace[42,44] delim[44,45] ident[45,50] whitespace[50,51] left-curly-bracket[51,52] whitespace[52,56] ident[56,63] colon[63,64] whitespace[64,65] ident[65,69] semicolon[69,70] whitespace[70,74] right-curly-bracket[74,75] whitespace[75,76] end=76
```

## parses: tree

```
Stylesheet[42,76]
  rules: QualifiedRule[44,75] block[51,75]
    prelude[0]: Delim[44,45] value="."
    prelude[1]: Ident[45,50] value="class"
    prelude[2]: Whitespace[50,51] value=" "
    declarations: Declaration[56,69] name="display" name[56,63] value[65,69]
      value: Ident[65,69] value="none"
```

## prints {"mode":"beautify"}: code

```
/** @noprettier -- reason to not format */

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
/** @noprettier -- reason to not format */

.class {    display: none;    }

```
