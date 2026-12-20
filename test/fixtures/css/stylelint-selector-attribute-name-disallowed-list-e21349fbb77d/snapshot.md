## tokenizes: tokens

```
comment[0,73|2,71|0,2]/* whitespace[73,74] ident[74,77] left-square-bracket[77,78] ident[78,83] delim[83,84] delim[84,85] string[85,90|86,89] right-square-bracket[90,91] comma[91,92] whitespace[92,93] comment[93,166|95,164|93,95]/* whitespace[166,167] ident[167,170] left-square-bracket[170,171] ident[171,173] delim[173,174] delim[174,175] string[175,180|176,179] right-square-bracket[180,181] comma[181,182] whitespace[182,183] comment[183,256|185,254|183,185]/* whitespace[256,257] ident[257,260] left-square-bracket[260,261] ident[261,269] delim[269,270] delim[270,271] string[271,276|272,275] right-square-bracket[276,277] whitespace[277,278] left-curly-bracket[278,279] whitespace[279,280] ident[280,285] colon[285,286] whitespace[286,287] ident[287,290] semicolon[290,291] whitespace[291,292] right-curly-bracket[292,293] end=293
```

## parses: tree

```
Stylesheet[73,293]
  rules: QualifiedRule[74,293] block[278,293]
    prelude[0]: Ident[74,77] value="div"
    prelude[1]: SimpleBlock[77,91] value="["
      value[0]: Ident[78,83] value="class"
      value[1]: Delim[83,84] value="*"
      value[2]: Delim[84,85] value="="
      value[3]: String[85,90] value="foo" value[86,89]
    prelude[2]: Comma[91,92] value=","
    prelude[3]: Whitespace[92,93] value=" "
    prelude[4]: Whitespace[166,167] value="\n"
    prelude[5]: Ident[167,170] value="div"
    prelude[6]: SimpleBlock[170,181] value="["
      value[0]: Ident[171,173] value="id"
      value[1]: Delim[173,174] value="*"
      value[2]: Delim[174,175] value="="
      value[3]: String[175,180] value="foo" value[176,179]
    prelude[7]: Comma[181,182] value=","
    prelude[8]: Whitespace[182,183] value="\n"
    prelude[9]: Whitespace[256,257] value="\n"
    prelude[10]: Ident[257,260] value="div"
    prelude[11]: SimpleBlock[260,277] value="["
      value[0]: Ident[261,269] value="data-foo"
      value[1]: Delim[269,270] value="*"
      value[2]: Delim[270,271] value="="
      value[3]: String[271,276] value="foo" value[272,275]
    prelude[12]: Whitespace[277,278] value="\n"
    declarations: Declaration[280,290] name="color" name[280,285] value[287,290]
      value: Ident[287,290] value="red"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line selector-attribute-name-disallowed-list */
div[class*="foo"], /* stylelint-disable-next-line selector-attribute-name-disallowed-list */
div[id*="foo"],
/* stylelint-disable-next-line selector-attribute-name-disallowed-list */
div[data-foo*="foo"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
div[class*=foo],div[data-foo*=foo],div[id*=foo]{color:red}
```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line selector-attribute-name-disallowed-list */
div[class*="foo"], /* stylelint-disable-next-line selector-attribute-name-disallowed-list */
div[id*="foo"],
/* stylelint-disable-next-line selector-attribute-name-disallowed-list */
div[data-foo*="foo"]
{ color: red; }
```
