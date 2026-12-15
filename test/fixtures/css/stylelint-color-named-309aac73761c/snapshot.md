## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,12] colon[12,13] whitespace[13,14] ident[14,18] whitespace[18,19] ident[19,23] whitespace[23,24] string[24,39|25,38] semicolon[39,40] whitespace[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[2,42]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,39] name="composes" name[4,12] value[14,39]
      value[0]: Ident[14,18] value="blue"
      value[1]: Whitespace[18,19] value=" "
      value[2]: Ident[19,23] value="from"
      value[3]: Whitespace[23,24] value=" "
      value[4]: String[24,39] value="lib/index.css" value[25,38]
```

## prints {"mode":"beautify"}: code

```
a {
  composes: blue from "lib/index.css";
}

```

## prints {"mode":"minify"}: code

```
a{composes:blue from"lib/index.css"}
```

## prints {"mode":"copy"}: code

```
a { composes: blue from 'lib/index.css'; }
```
