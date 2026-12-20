## tokenizes: tokens

```
ident[0,3] whitespace[3,4] ident[4,13] whitespace[13,14] ident[14,17] whitespace[17,19] delim[19,20] ident[20,25] whitespace[25,26] left-curly-bracket[26,27] whitespace[27,31] ident[31,38] colon[38,39] whitespace[39,40] ident[40,44] semicolon[44,45] whitespace[45,49] right-curly-bracket[49,50] whitespace[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,50] block[26,50]
    prelude[0]: Ident[0,3] value="---"
    prelude[1]: Whitespace[3,4] value="\n"
    prelude[2]: Ident[4,13] value="something"
    prelude[3]: Whitespace[13,14] value="\n"
    prelude[4]: Ident[14,17] value="---"
    prelude[5]: Whitespace[17,19] value="\n\n"
    prelude[6]: Delim[19,20] value="."
    prelude[7]: Ident[20,25] value="class"
    prelude[8]: Whitespace[25,26] value=" "
    declarations: Declaration[31,44] name="display" name[31,38] value[40,44]
      value: Ident[40,44] value="none"
```

## prints {"mode":"beautify"}: code

```
--- something --- .class {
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

.class {    display: none;    }

```
