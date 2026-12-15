## tokenizes: tokens

```
comment[0,22|2,20|0,2]/* whitespace[22,24] delim[24,25] ident[25,30] whitespace[30,31] left-curly-bracket[31,32] whitespace[32,36] ident[36,43] colon[43,44] whitespace[44,45] ident[45,49] semicolon[49,50] whitespace[50,54] right-curly-bracket[54,55] whitespace[55,56] end=56
```

## parses: tree

```
Stylesheet[22,56]
  rules: QualifiedRule[24,55] block[31,55]
    prelude[0]: Delim[24,25] value="."
    prelude[1]: Ident[25,30] value="class"
    prelude[2]: Whitespace[30,31] value=" "
    declarations: Declaration[36,49] name="display" name[36,43] value[45,49]
      value: Ident[45,49] value="none"
```

## prints {"mode":"beautify"}: code

```
/**
 * hello world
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
 * hello world
 */

.class {    display: none;    }

```
