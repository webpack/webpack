## tokenizes: tokens

```
delim[0,1] ident[1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,15] ident[15,23] colon[23,24] whitespace[24,25] ident[25,33] whitespace[33,34] ident[34,38] whitespace[38,39] string[39,115|40,114] semicolon[115,116] whitespace[116,117] right-curly-bracket[117,118] whitespace[118,119] end=119
```

## parses: tree

```
Stylesheet[0,119]
  rules: QualifiedRule[0,118] block[11,118]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,10] value="reference"
    prelude[2]: Whitespace[10,11] value=" "
    declarations: Declaration[15,115] name="composes" name[15,23] value[25,115]
      value[0]: Ident[25,33] value="selector"
      value[1]: Whitespace[33,34] value=" "
      value[2]: Ident[34,38] value="from"
      value[3]: Whitespace[38,39] value=" "
      value[4]: String[39,115] value="a/long/file/path/exceeding/the/maximum/length/forcing/a/line-wrap/file.css" value[40,114]
```

## prints {"mode":"beautify"}: code

```
.reference {
  composes: selector from "a/long/file/path/exceeding/the/maximum/length/forcing/a/line-wrap/file.css";
}
```

## prints {"mode":"minify"}: code

```
.reference{composes:selector from"a/long/file/path/exceeding/the/maximum/length/forcing/a/line-wrap/file.css"}
```

## prints {"mode":"copy"}: code

```
.reference {
  composes: selector from "a/long/file/path/exceeding/the/maximum/length/forcing/a/line-wrap/file.css";
}

```
