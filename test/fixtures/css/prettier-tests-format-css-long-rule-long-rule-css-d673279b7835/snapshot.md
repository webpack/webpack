## tokenizes: tokens

```
delim[0,1] ident[1,42] comma[42,43] whitespace[43,44] delim[44,45] ident[45,86] comma[86,87] whitespace[87,88] delim[88,89] ident[89,130] whitespace[130,131] left-curly-bracket[131,132] whitespace[132,133] right-curly-bracket[133,134] whitespace[134,135] end=135
```

## parses: tree

```
Stylesheet[0,135]
  rules: QualifiedRule[0,134] block[131,134]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,42] value="nuclide-resize-sensitive-container-sensor"
    prelude[2]: Comma[42,43] value=","
    prelude[3]: Whitespace[43,44] value="\n"
    prelude[4]: Delim[44,45] value="."
    prelude[5]: Ident[45,86] value="nuclide-resize-sensitive-container-expand"
    prelude[6]: Comma[86,87] value=","
    prelude[7]: Whitespace[87,88] value="\n"
    prelude[8]: Delim[88,89] value="."
    prelude[9]: Ident[89,130] value="nuclide-resize-sensitive-container-shrink"
    prelude[10]: Whitespace[130,131] value=" "
```

## prints {"mode":"beautify"}: code

```
.nuclide-resize-sensitive-container-sensor, .nuclide-resize-sensitive-container-expand, .nuclide-resize-sensitive-container-shrink {}
```

## prints {"mode":"copy"}: code

```
.nuclide-resize-sensitive-container-sensor,
.nuclide-resize-sensitive-container-expand,
.nuclide-resize-sensitive-container-shrink {
}

```
