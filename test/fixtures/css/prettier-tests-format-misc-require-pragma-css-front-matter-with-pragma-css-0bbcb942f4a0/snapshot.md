## tokenizes: tokens

```
ident[0,3] whitespace[3,4] ident[4,13] whitespace[13,14] ident[14,17] whitespace[17,19] comment[19,35|21,33|19,21]/* whitespace[35,37] delim[37,38] ident[38,43] whitespace[43,44] left-curly-bracket[44,45] whitespace[45,49] ident[49,56] colon[56,57] whitespace[57,58] ident[58,62] semicolon[62,63] whitespace[63,67] right-curly-bracket[67,68] whitespace[68,69] end=69
```

## parses: tree

```
Stylesheet[0,69]
  rules: QualifiedRule[0,68] block[44,68]
    prelude[0]: Ident[0,3] value="---"
    prelude[1]: Whitespace[3,4] value="\n"
    prelude[2]: Ident[4,13] value="something"
    prelude[3]: Whitespace[13,14] value="\n"
    prelude[4]: Ident[14,17] value="---"
    prelude[5]: Whitespace[17,19] value="\n\n"
    prelude[6]: Whitespace[35,37] value="\n\n"
    prelude[7]: Delim[37,38] value="."
    prelude[8]: Ident[38,43] value="class"
    prelude[9]: Whitespace[43,44] value=" "
    declarations: Declaration[49,62] name="display" name[49,56] value[58,62]
      value: Ident[58,62] value="none"
```

## prints {"mode":"beautify"}: code

```
---
something
---
/** @prettier */
.class {
  display: none;
}

```

## prints {"mode":"minify"}: code

```
--- something --- .class{display:none}
```

## prints {"mode":"copy"}: code

```
---
something
---

/** @prettier */

.class {    display: none;    }

```
