## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,29] whitespace[29,30] left-parenthesis[30,31] ident[31,40] colon[40,41] whitespace[41,42] dimension[42,46|42,44|44,46]integer right-parenthesis[46,47] semicolon[47,48] whitespace[48,49] at-keyword[49,55|50,55] whitespace[55,56] left-parenthesis[56,57] ident[57,72] right-parenthesis[72,73] whitespace[73,74] left-curly-bracket[74,75] right-curly-bracket[75,76] whitespace[76,77] at-keyword[77,83|78,83] whitespace[83,84] left-parenthesis[84,85] ident[85,100] right-parenthesis[100,101] whitespace[101,102] ident[102,105] whitespace[105,106] left-parenthesis[106,107] ident[107,113] right-parenthesis[113,114] whitespace[114,115] left-curly-bracket[115,116] right-curly-bracket[116,117] end=117
```

## parses: tree

```
Stylesheet[0,117]
  rules[0]: AtRule[0,47] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,29] value="--narrow-window"
    prelude[2]: Whitespace[29,30] value=" "
    prelude[3]: SimpleBlock[30,47] value="("
      value[0]: Ident[31,40] value="max-width"
      value[1]: Colon[40,41] value=":"
      value[2]: Whitespace[41,42] value=" "
      value[3]: Dimension[42,46] name="em" value=30 integer name[44,46] value[42,44]
  rules[1]: AtRule[49,76] name="media" name[50,55] block[74,76]
    prelude[0]: Whitespace[55,56] value=" "
    prelude[1]: SimpleBlock[56,73] value="("
      value: Ident[57,72] value="--narrow-window"
    prelude[2]: Whitespace[73,74] value=" "
  rules[2]: AtRule[77,117] name="media" name[78,83] block[115,117]
    prelude[0]: Whitespace[83,84] value=" "
    prelude[1]: SimpleBlock[84,101] value="("
      value: Ident[85,100] value="--narrow-window"
    prelude[2]: Whitespace[101,102] value=" "
    prelude[3]: Ident[102,105] value="and"
    prelude[4]: Whitespace[105,106] value=" "
    prelude[5]: SimpleBlock[106,114] value="("
      value: Ident[107,113] value="script"
    prelude[6]: Whitespace[114,115] value=" "
```

## prints {"mode":"beautify"}: code

```
@custom-media --narrow-window (max-width: 30em);
@media (--narrow-window) {
}
@media (--narrow-window) and (script) {
}

```

## prints {"mode":"minify"}: code

```
@custom-media --narrow-window (width<=30em);
```

## prints {"mode":"copy"}: code

```
@custom-media --narrow-window (max-width: 30em);
@media (--narrow-window) {}
@media (--narrow-window) and (script) {}
```
