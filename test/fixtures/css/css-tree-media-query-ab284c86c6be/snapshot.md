## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] whitespace[10,11] comment[11,16|13,14|11,13]/* whitespace[16,17] left-parenthesis[17,18] comment[18,23|20,21|18,20]/* ident[23,26] comment[26,31|28,29|26,28]/* colon[31,32] comment[32,37|34,35|32,34]/* number[37,38]integer comment[38,43|40,41|38,40]/* right-parenthesis[43,44] left-curly-bracket[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: AtRule[0,46] name="media" name[1,6] block[44,46]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    prelude[2]: Whitespace[10,11] value=" "
    prelude[3]: Whitespace[16,17] value=" "
    prelude[4]: SimpleBlock[17,44] value="("
      value[0]: Ident[23,26] value="foo"
      value[1]: Colon[31,32] value=":"
      value[2]: Number[37,38] value=1 integer value[37,38]
```

## prints {"mode":"beautify"}: code

```
@media all /*0*/ (/*1*/foo/*2*/:/*3*/1/*4*/) {
}

```

## prints {"mode":"copy"}: code

```
@media all /*0*/ (/*1*/foo/*2*/:/*3*/1/*4*/){}
```
