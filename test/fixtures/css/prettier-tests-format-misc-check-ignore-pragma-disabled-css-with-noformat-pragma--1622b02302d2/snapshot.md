## tokenizes: tokens

```
comment[0,16|2,14|0,2]/* whitespace[16,18] delim[18,19] ident[19,24] whitespace[24,25] left-curly-bracket[25,26] whitespace[26,30] ident[30,37] colon[37,38] whitespace[38,39] ident[39,43] semicolon[43,44] whitespace[44,48] right-curly-bracket[48,49] whitespace[49,50] end=50
```

## parses: tree

```
Stylesheet[16,50]
  rules: QualifiedRule[18,49] block[25,49]
    prelude[0]: Delim[18,19] value="."
    prelude[1]: Ident[19,24] value="class"
    prelude[2]: Whitespace[24,25] value=" "
    declarations: Declaration[30,43] name="display" name[30,37] value[39,43]
      value: Ident[39,43] value="none"
```

## prints {"mode":"beautify"}: code

```
/** @noformat */

.class {
  display: none;
}

```

## prints {"mode":"minify"}: code

```
.class{display:none}
```

## prints {"mode":"copy"}: code

```
/** @noformat */

.class {    display: none;    }

```
