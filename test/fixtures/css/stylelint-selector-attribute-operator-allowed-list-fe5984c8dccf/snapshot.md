## tokenizes: tokens

```
comment[0,74|2,72|0,2]/* whitespace[74,75] ident[75,76] left-square-bracket[76,77] ident[77,82] delim[82,83] delim[83,84] string[84,89|85,88] right-square-bracket[89,90] comma[90,91] whitespace[91,92] comment[92,166|94,164|92,94]/* whitespace[166,167] ident[167,168] left-square-bracket[168,169] ident[169,171] delim[171,172] delim[172,173] string[173,178|174,177] right-square-bracket[178,179] comma[179,180] whitespace[180,181] comment[181,255|183,253|181,183]/* whitespace[255,256] ident[256,257] left-square-bracket[257,258] ident[258,266] delim[266,267] delim[267,268] string[268,273|269,272] right-square-bracket[273,274] whitespace[274,275] left-curly-bracket[275,276] whitespace[276,277] right-curly-bracket[277,278] end=278
```

## parses: tree

```
Stylesheet[74,278]
  rules: QualifiedRule[75,278] block[275,278]
    prelude[0]: Ident[75,76] value="a"
    prelude[1]: SimpleBlock[76,90] value="["
      value[0]: Ident[77,82] value="class"
      value[1]: Delim[82,83] value="*"
      value[2]: Delim[83,84] value="="
      value[3]: String[84,89] value="foo" value[85,88]
    prelude[2]: Comma[90,91] value=","
    prelude[3]: Whitespace[91,92] value=" "
    prelude[4]: Whitespace[166,167] value="\n"
    prelude[5]: Ident[167,168] value="a"
    prelude[6]: SimpleBlock[168,179] value="["
      value[0]: Ident[169,171] value="id"
      value[1]: Delim[171,172] value="*"
      value[2]: Delim[172,173] value="="
      value[3]: String[173,178] value="foo" value[174,177]
    prelude[7]: Comma[179,180] value=","
    prelude[8]: Whitespace[180,181] value="\n"
    prelude[9]: Whitespace[255,256] value="\n"
    prelude[10]: Ident[256,257] value="a"
    prelude[11]: SimpleBlock[257,274] value="["
      value[0]: Ident[258,266] value="data-foo"
      value[1]: Delim[266,267] value="*"
      value[2]: Delim[267,268] value="="
      value[3]: String[268,273] value="foo" value[269,272]
    prelude[12]: Whitespace[274,275] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line selector-attribute-operator-allowed-list */
a[class*="foo"], /* stylelint-disable-next-line selector-attribute-operator-allowed-list */
a[id*="foo"],
/* stylelint-disable-next-line selector-attribute-operator-allowed-list */
a[data-foo*="foo"] {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line selector-attribute-operator-allowed-list */
a[class*="foo"], /* stylelint-disable-next-line selector-attribute-operator-allowed-list */
a[id*="foo"],
/* stylelint-disable-next-line selector-attribute-operator-allowed-list */
a[data-foo*="foo"]
{ }
```
