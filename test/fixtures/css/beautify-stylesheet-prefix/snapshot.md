## tokenizes: tokens

```
ident[0,1] whitespace[1,3] comment[3,14|5,12|3,5]/* whitespace[14,16] ident[16,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] ident[23,30] colon[30,31] whitespace[31,32] string[32,35|33,34] semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] whitespace[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,38] block[21,38]
    prelude[0]: Ident[0,1] value="﻿"
    prelude[1]: Whitespace[1,3] value="\n\n"
    prelude[2]: Whitespace[14,16] value="\n\n"
    prelude[3]: Ident[16,20] value="html"
    prelude[4]: Whitespace[20,21] value=" "
    declarations: Declaration[23,35] name="content" name[23,30] value[32,35]
      value: String[32,35] value="﻿" value[33,34]
```

## prints {"mode":"beautify"}: code

```
﻿/* First */

html {
  content: "﻿";
}

```

## prints {"mode":"minify"}: code

```
html{content:"﻿"}
```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
﻿/* First */

html {
    content: "﻿";
}

```

## prints {"mode":"beautify","transforms":{"comments":false},"source":"input.css"}: code

```
﻿html {
  content: "﻿";
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
html{content:"﻿"}
```

## prints {"mode":"copy"}: code

```
﻿

/* First */

html { content: "﻿"; }

```

## prints {"mode":"beautify","as":"rule","source":"input.css"}: code

```
﻿
/* First */
html {
  content: "﻿";
}
```
