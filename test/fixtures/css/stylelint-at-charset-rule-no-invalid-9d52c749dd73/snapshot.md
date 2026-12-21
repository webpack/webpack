## tokenizes: tokens

```
ident[0,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] ident[5,10] colon[10,11] whitespace[11,12] ident[12,15] semicolon[15,16] whitespace[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[3,18]
    prelude[0]: Ident[0,2] value="﻿a"
    prelude[1]: Whitespace[2,3] value=" "
    declarations: Declaration[5,15] name="color" name[5,10] value[12,15]
      value: Ident[12,15] value="red"
```

## prints {"mode":"beautify"}: code

```
﻿a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{color:red}
```

## prints {"mode":"copy"}: code

```
﻿a { color: red; }
```

## prints {"as":"embedded-stylesheet","print":"cssMinify","minimizer":{"asset":"index.html"}}: code

```
﻿a{color:red}
── map
{"version":3,"file":"index.html","sources":["index.html"],"sourcesContent":["﻿a { color: red; }"],"names":[],"mappings":"AAAA"}
```

## prints {"print":"cssMinify","minimizer":{"asset":"a.css"}}: code

```
a{color:red}
── map
{"version":3,"file":"a.css","sources":["a.css"],"sourcesContent":["﻿a { color: red; }"],"names":[],"mappings":"AAAC"}
```
