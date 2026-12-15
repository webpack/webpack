## tokenizes: tokens

```
ident[0,1] whitespace[1,3] comment[3,22|5,20|3,5]/* whitespace[22,24] ident[24,28] whitespace[28,29] left-curly-bracket[29,30] whitespace[30,33] ident[33,40] colon[40,41] whitespace[41,42] string[42,48|43,47] semicolon[48,49] whitespace[49,51] right-curly-bracket[51,52] whitespace[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,52] block[29,52]
    prelude[0]: Ident[0,1] value="﻿"
    prelude[1]: Whitespace[1,3] value="\n\n"
    prelude[2]: Whitespace[22,24] value="\n\n"
    prelude[3]: Ident[24,28] value="html"
    prelude[4]: Whitespace[28,29] value=" "
    declarations: Declaration[33,48] name="content" name[33,40] value[42,48]
      value: String[42,48] value="#{1}" value[43,47]
```

## prints {"mode":"beautify"}: code

```
﻿/* Block comment */

html {
  content: "#{1}";
}

```

## prints {"mode":"minify"}: code

```
html{content:"#{1}"}
```

## prints {"mode":"copy"}: code

```
﻿

/* Block comment */

html {
  content: "#{1}";

}

```
