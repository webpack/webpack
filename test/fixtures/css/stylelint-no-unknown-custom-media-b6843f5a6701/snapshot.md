## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,29] whitespace[29,30] left-parenthesis[30,31] ident[31,40] colon[40,41] whitespace[41,42] dimension[42,46|42,44|44,46]integer right-parenthesis[46,47] semicolon[47,48] whitespace[48,49] at-keyword[49,55|50,55] whitespace[55,56] left-parenthesis[56,57] ident[57,73] right-parenthesis[73,74] whitespace[74,75] left-curly-bracket[75,76] right-curly-bracket[76,77] whitespace[77,78] at-keyword[78,84|79,84] whitespace[84,85] left-parenthesis[85,86] ident[86,101] right-parenthesis[101,102] whitespace[102,103] ident[103,106] whitespace[106,107] left-parenthesis[107,108] ident[108,114] right-parenthesis[114,115] whitespace[115,116] left-curly-bracket[116,117] right-curly-bracket[117,118] end=118
```

## parses: tree

```
Stylesheet[0,118]
  rules[0]: AtRule[0,47] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,29] value="--narrow-window"
    prelude[2]: Whitespace[29,30] value=" "
    prelude[3]: SimpleBlock[30,47] value="("
      value[0]: Ident[31,40] value="max-width"
      value[1]: Colon[40,41] value=":"
      value[2]: Whitespace[41,42] value=" "
      value[3]: Dimension[42,46] name="em" value=30 integer name[44,46] value[42,44]
  rules[1]: AtRule[49,77] name="media" name[50,55] block[75,77]
    prelude[0]: Whitespace[55,56] value=" "
    prelude[1]: SimpleBlock[56,74] value="("
      value: Ident[57,73] value="--narrow-windows"
    prelude[2]: Whitespace[74,75] value=" "
  rules[2]: AtRule[78,118] name="media" name[79,84] block[116,118]
    prelude[0]: Whitespace[84,85] value=" "
    prelude[1]: SimpleBlock[85,102] value="("
      value: Ident[86,101] value="--narrow-window"
    prelude[2]: Whitespace[102,103] value=" "
    prelude[3]: Ident[103,106] value="and"
    prelude[4]: Whitespace[106,107] value=" "
    prelude[5]: SimpleBlock[107,115] value="("
      value: Ident[108,114] value="script"
    prelude[6]: Whitespace[115,116] value=" "
```

## prints {"mode":"beautify"}: code

```
@custom-media --narrow-window (max-width: 30em);
@media (--narrow-windows) {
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
@media (--narrow-windows) {}
@media (--narrow-window) and (script) {}
```
