## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,12] colon[12,13] whitespace[13,14] ident[14,18] whitespace[18,19] ident[19,23] whitespace[23,24] ident[24,28] whitespace[28,29] string[29,44|30,43] semicolon[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[2,47]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,44] name="composes" name[4,12] value[14,44]
      value[0]: Ident[14,18] value="grey"
      value[1]: Whitespace[18,19] value=" "
      value[2]: Ident[19,23] value="blue"
      value[3]: Whitespace[23,24] value=" "
      value[4]: Ident[24,28] value="from"
      value[5]: Whitespace[28,29] value=" "
      value[6]: String[29,44] value="lib/index.css" value[30,43]
```

## prints {"mode":"beautify"}: code

```
a {
  composes: grey blue from "lib/index.css";
}

```

## prints {"mode":"minify"}: code

```
a{composes:grey blue from"lib/index.css"}
```

## prints {"mode":"copy"}: code

```
a { composes: grey blue from 'lib/index.css'; }
```
