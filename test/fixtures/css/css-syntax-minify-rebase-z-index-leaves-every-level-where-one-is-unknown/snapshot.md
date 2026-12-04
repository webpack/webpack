## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] ident[5,12] colon[12,13] whitespace[13,14] number[14,18]integer whitespace[18,19] right-curly-bracket[19,20] whitespace[20,21] delim[21,22] ident[22,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,26] ident[26,33] colon[33,34] whitespace[34,35] function[35,39|35,38] ident[39,42] right-parenthesis[42,43] whitespace[43,44] right-curly-bracket[44,45] whitespace[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules[0]: QualifiedRule[0,20] block[3,20]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    declarations: Declaration[5,19] name="z-index" name[5,12] value[14,18]
      value: Number[14,18] value=1000 integer value[14,18]
  rules[1]: QualifiedRule[21,45] block[24,45]
    prelude[0]: Delim[21,22] value="."
    prelude[1]: Ident[22,23] value="b"
    prelude[2]: Whitespace[23,24] value=" "
    declarations: Declaration[26,44] name="z-index" name[26,33] value[35,43]
      value: Function[35,43] name="var" name[35,38]
        value: Ident[39,42] value="--z"
```

## prints {"mode":"minify"}: code

```
.a{z-index:1000}.b{z-index:var(--z)}
```

## prints {"mode":"minify","transforms":{"rebaseZIndex":true}}: code

```
.a{z-index:1000}.b{z-index:var(--z)}
```

## prints {"print":"cssMinify","rebaseZIndex":true}: code

```
.a{z-index:1000}.b{z-index:var(--z)}
── map
{"version":3,"file":"index.css","sources":["index.css"],"sourcesContent":[".a { z-index: 1000 }\n.b { z-index: var(--z) }\n"],"names":[],"mappings":"AAAA,gBACA"}
```
