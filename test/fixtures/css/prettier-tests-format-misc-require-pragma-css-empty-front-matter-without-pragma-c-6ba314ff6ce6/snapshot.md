## tokenizes: tokens

```
ident[0,3] whitespace[3,4] ident[4,7] whitespace[7,9] delim[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,21] ident[21,28] colon[28,29] whitespace[29,30] ident[30,34] semicolon[34,35] whitespace[35,39] right-curly-bracket[39,40] whitespace[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,40] block[16,40]
    prelude[0]: Ident[0,3] value="---"
    prelude[1]: Whitespace[3,4] value="\n"
    prelude[2]: Ident[4,7] value="---"
    prelude[3]: Whitespace[7,9] value="\n\n"
    prelude[4]: Delim[9,10] value="."
    prelude[5]: Ident[10,15] value="class"
    prelude[6]: Whitespace[15,16] value=" "
    declarations: Declaration[21,34] name="display" name[21,28] value[30,34]
      value: Ident[30,34] value="none"
```

## prints {"mode":"beautify"}: code

```
--- --- .class {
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

.class {    display: none;    }

```
