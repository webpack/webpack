## tokenizes: tokens

```
ident[0,3] whitespace[3,4] ident[4,7] whitespace[7,9] comment[9,25|11,23|9,11]/* whitespace[25,27] delim[27,28] ident[28,33] whitespace[33,34] left-curly-bracket[34,35] whitespace[35,39] ident[39,46] colon[46,47] whitespace[47,48] ident[48,52] semicolon[52,53] whitespace[53,57] right-curly-bracket[57,58] whitespace[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: QualifiedRule[0,58] block[34,58]
    prelude[0]: Ident[0,3] value="---"
    prelude[1]: Whitespace[3,4] value="\n"
    prelude[2]: Ident[4,7] value="---"
    prelude[3]: Whitespace[7,9] value="\n\n"
    prelude[4]: Whitespace[25,27] value="\n\n"
    prelude[5]: Delim[27,28] value="."
    prelude[6]: Ident[28,33] value="class"
    prelude[7]: Whitespace[33,34] value=" "
    declarations: Declaration[39,52] name="display" name[39,46] value[48,52]
      value: Ident[48,52] value="none"
```

## prints {"mode":"beautify"}: code

```
---
---
/** @prettier */
.class {
  display: none;
}

```

## prints {"mode":"minify"}: code

```
--- --- .class{display:none}
```

## prints {"mode":"copy"}: code

```
---
---

/** @prettier */

.class {    display: none;    }

```
