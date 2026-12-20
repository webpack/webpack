## tokenizes: tokens

```
comment[0,77|2,75|0,2]/* whitespace[77,78] ident[78,79] left-square-bracket[79,80] ident[80,85] delim[85,86] delim[86,87] string[87,92|88,91] right-square-bracket[92,93] comma[93,94] whitespace[94,95] comment[95,172|97,170|95,97]/* whitespace[172,173] ident[173,174] left-square-bracket[174,175] ident[175,177] delim[177,178] delim[178,179] string[179,184|180,183] right-square-bracket[184,185] comma[185,186] whitespace[186,187] comment[187,264|189,262|187,189]/* whitespace[264,265] ident[265,266] left-square-bracket[266,267] ident[267,275] delim[275,276] delim[276,277] string[277,282|278,281] right-square-bracket[282,283] whitespace[283,284] left-curly-bracket[284,285] whitespace[285,286] right-curly-bracket[286,287] end=287
```

## parses: tree

```
Stylesheet[77,287]
  rules: QualifiedRule[78,287] block[284,287]
    prelude[0]: Ident[78,79] value="a"
    prelude[1]: SimpleBlock[79,93] value="["
      value[0]: Ident[80,85] value="class"
      value[1]: Delim[85,86] value="*"
      value[2]: Delim[86,87] value="="
      value[3]: String[87,92] value="foo" value[88,91]
    prelude[2]: Comma[93,94] value=","
    prelude[3]: Whitespace[94,95] value=" "
    prelude[4]: Whitespace[172,173] value="\n"
    prelude[5]: Ident[173,174] value="a"
    prelude[6]: SimpleBlock[174,185] value="["
      value[0]: Ident[175,177] value="id"
      value[1]: Delim[177,178] value="~"
      value[2]: Delim[178,179] value="="
      value[3]: String[179,184] value="foo" value[180,183]
    prelude[7]: Comma[185,186] value=","
    prelude[8]: Whitespace[186,187] value="\n"
    prelude[9]: Whitespace[264,265] value="\n"
    prelude[10]: Ident[265,266] value="a"
    prelude[11]: SimpleBlock[266,283] value="["
      value[0]: Ident[267,275] value="data-foo"
      value[1]: Delim[275,276] value="*"
      value[2]: Delim[276,277] value="="
      value[3]: String[277,282] value="foo" value[278,281]
    prelude[12]: Whitespace[283,284] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line selector-attribute-operator-disallowed-list */
a[class*="foo"], /* stylelint-disable-next-line selector-attribute-operator-disallowed-list */
a[id~="foo"],
/* stylelint-disable-next-line selector-attribute-operator-disallowed-list */
a[data-foo*="foo"] {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line selector-attribute-operator-disallowed-list */
a[class*="foo"], /* stylelint-disable-next-line selector-attribute-operator-disallowed-list */
a[id~="foo"],
/* stylelint-disable-next-line selector-attribute-operator-disallowed-list */
a[data-foo*="foo"]
{ }
```
