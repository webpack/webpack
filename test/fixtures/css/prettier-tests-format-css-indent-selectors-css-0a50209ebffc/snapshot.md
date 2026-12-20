## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] delim[6,7] whitespace[7,8] delim[8,9] ident[9,31] colon[31,32] function[32,36|32,35] delim[36,37] ident[37,49] right-parenthesis[49,50] colon[50,51] function[51,55|51,54] left-square-bracket[55,56] ident[56,69] delim[69,70] delim[70,71] string[71,85|72,84] right-square-bracket[85,86] right-parenthesis[86,87] whitespace[87,92] delim[92,93] whitespace[93,94] delim[94,95] ident[95,117] delim[117,118] ident[118,130] left-square-bracket[130,131] ident[131,144] delim[144,145] delim[145,146] string[146,160|147,159] right-square-bracket[160,161] whitespace[161,162] left-curly-bracket[162,163] whitespace[163,168] ident[168,175] colon[175,176] whitespace[176,177] ident[177,181] semicolon[181,182] whitespace[182,185] right-curly-bracket[185,186] whitespace[186,187] right-curly-bracket[187,188] whitespace[188,189] end=189
```

## parses: tree

```
Stylesheet[0,189]
  rules: QualifiedRule[0,188] block[2,188]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[6,186] block[162,186]
      prelude[0]: Delim[6,7] value="~"
      prelude[1]: Whitespace[7,8] value=" "
      prelude[2]: Delim[8,9] value="."
      prelude[3]: Ident[9,31] value="Pagination-itemWrapper"
      prelude[4]: Colon[31,32] value=":"
      prelude[5]: Function[32,50] name="not" name[32,35]
        value[0]: Delim[36,37] value="."
        value[1]: Ident[37,49] value="is-separator"
      prelude[6]: Colon[50,51] value=":"
      prelude[7]: Function[51,87] name="not" name[51,54]
        value: SimpleBlock[55,86] value="["
          value[0]: Ident[56,69] value="data-priority"
          value[1]: Delim[69,70] value="^"
          value[2]: Delim[70,71] value="="
          value[3]: String[71,85] value="#{$priority}" value[72,84]
      prelude[8]: Whitespace[87,92] value="\n    "
      prelude[9]: Delim[92,93] value="~"
      prelude[10]: Whitespace[93,94] value=" "
      prelude[11]: Delim[94,95] value="."
      prelude[12]: Ident[95,117] value="Pagination-itemWrapper"
      prelude[13]: Delim[117,118] value="."
      prelude[14]: Ident[118,130] value="is-separator"
      prelude[15]: SimpleBlock[130,161] value="["
        value[0]: Ident[131,144] value="data-priority"
        value[1]: Delim[144,145] value="^"
        value[2]: Delim[145,146] value="="
        value[3]: String[146,160] value="#{$priority}" value[147,159]
      prelude[16]: Whitespace[161,162] value=" "
      declarations: Declaration[168,181] name="display" name[168,175] value[177,181]
        value: Ident[177,181] value="flex"
```

## prints {"mode":"beautify"}: code

```
a {
  ~ .Pagination-itemWrapper:not(.is-separator):not(
      [data-priority^="#{$priority}"]
    )
    ~ .Pagination-itemWrapper.is-separator[data-priority^="#{$priority}"] {
    display: flex;
  }
}

```

## prints {"mode":"minify"}: code

```
a{~.Pagination-itemWrapper:not(.is-separator):not([data-priority^="#{$priority}"])~.Pagination-itemWrapper.is-separator[data-priority^="#{$priority}"]{display:flex}}
```

## prints {"mode":"copy"}: code

```
a {
  ~ .Pagination-itemWrapper:not(.is-separator):not([data-priority^='#{$priority}'])
    ~ .Pagination-itemWrapper.is-separator[data-priority^='#{$priority}'] {
    display: flex;
  }
}

```
