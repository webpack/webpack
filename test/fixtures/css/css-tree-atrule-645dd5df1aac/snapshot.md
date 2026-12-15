## tokenizes: tokens

```
at-keyword[0,7|1,7] comment[7,15|9,13|7,9]/* ident[15,16] comment[16,24|18,22|16,18]/* whitespace[24,25] ident[25,26] comment[26,34|28,32|26,28]/* left-curly-bracket[34,35] comment[35,43|37,41|35,37]/* ident[43,44] comment[44,52|46,50|44,46]/* left-curly-bracket[52,53] comment[53,61|55,59|53,55]/* ident[61,62] comment[62,70|64,68|62,64]/* colon[70,71] comment[71,79|73,77|71,73]/* ident[79,80] comment[80,88|82,86|80,82]/* right-curly-bracket[88,89] comment[89,97|91,95|89,91]/* right-curly-bracket[97,98] end=98
```

## parses: tree

```
Stylesheet[0,98]
  rules: AtRule[0,98] name="atrule" name[1,7] block[34,98]
    prelude[0]: Ident[15,16] value="x"
    prelude[1]: Whitespace[24,25] value=" "
    prelude[2]: Ident[25,26] value="y"
    rules: QualifiedRule[43,89] block[52,89]
      prelude: Ident[43,44] value="s"
      declarations: Declaration[61,88] name="p" name[61,62] value[79,80]
        value: Ident[79,80] value="v"
```

## prints {"mode":"beautify"}: code

```
@atrule /*test*/x/*test*/ y/*test*/ {
  /*test*/
  s/*test*/ {
    /*test*/
    p/*test*/:/*test*/ v /*test*/;
  } /*test*/
}

```

## prints {"mode":"minify"}: code

```
@atrule x y{s{p:v}}
```

## prints {"mode":"copy"}: code

```
@atrule/*test*/x/*test*/ y/*test*/{/*test*/s/*test*/{/*test*/p/*test*/:/*test*/v/*test*/}/*test*/}
```
