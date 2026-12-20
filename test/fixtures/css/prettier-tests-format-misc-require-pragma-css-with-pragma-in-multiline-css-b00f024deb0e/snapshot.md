## tokenizes: tokens

```
comment[0,55|2,53|0,2]/* whitespace[55,57] delim[57,58] ident[58,63] whitespace[63,64] left-curly-bracket[64,65] whitespace[65,69] ident[69,76] colon[76,77] whitespace[77,78] ident[78,82] semicolon[82,83] whitespace[83,87] right-curly-bracket[87,88] whitespace[88,89] end=89
```

## parses: tree

```
Stylesheet[55,89]
  rules: QualifiedRule[57,88] block[64,88]
    prelude[0]: Delim[57,58] value="."
    prelude[1]: Ident[58,63] value="class"
    prelude[2]: Whitespace[63,64] value=" "
    declarations: Declaration[69,82] name="display" name[69,76] value[78,82]
      value: Ident[78,82] value="none"
```

## prints {"mode":"beautify"}: code

```
/**
 * MIT LICENSE
 * 
 * bla bla bla
 *
 * @format
 */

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
/**
 * MIT LICENSE
 * 
 * bla bla bla
 *
 * @format
 */

.class {    display: none;    }

```
