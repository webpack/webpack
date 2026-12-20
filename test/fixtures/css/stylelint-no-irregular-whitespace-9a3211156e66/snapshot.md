## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,8] comment[8,23|10,21|8,10]/* whitespace[23,25] ident[25,33] colon[33,34] whitespace[34,35] comment[35,50|37,48|35,37]/* whitespace[50,52] ident[52,53] whitespace[53,54] comment[54,69|56,67|54,56]/* whitespace[69,71] dimension[71,78|71,72|72,78]integer whitespace[78,80] comment[80,95|82,93|80,82]/* whitespace[95,97] function[97,102|97,101] dimension[102,106|102,103|103,106]integer delim[106,107] whitespace[107,108] dimension[108,111|108,109|109,111]integer right-parenthesis[111,112] semicolon[112,113] whitespace[113,114] right-curly-bracket[114,115] end=115
```

## parses: tree

```
Stylesheet[0,115]
  rules: QualifiedRule[0,115] block[5,115]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[25,112] name="padding " name[25,33] value[52,112]
      value[0]: Ident[52,53] value=" "
      value[1]: Whitespace[53,54] value=" "
      value[2]: Whitespace[69,71] value="\n\t"
      value[3]: Dimension[71,78] name="px 2px" value=1 integer name[72,78] value[71,72]
      value[4]: Whitespace[78,80] value="\n\t"
      value[5]: Whitespace[95,97] value="\n\t"
      value[6]: Function[97,112] name="calc" name[97,101]
        value[0]: Dimension[102,106] name="px " value=5 integer name[103,106] value[102,103]
        value[1]: Delim[106,107] value="+"
        value[2]: Whitespace[107,108] value=" "
        value[3]: Dimension[108,111] name="px" value=6 integer name[109,111] value[108,109]
```

## prints {"mode":"beautify"}: code

```
.foo {
  /* a comment */
  padding : /* a comment */   /* a comment */ 1px 2px /* a comment */
      calc(5px + 6px);
}

```

## prints {"mode":"minify"}: code

```
.foo{padding :  1px 2px calc(5px + 6px)}
```

## prints {"mode":"copy"}: code

```
.foo {
	/* a comment */
	padding : /* a comment */
	  /* a comment */
	1px 2px
	/* a comment */
	calc(5px + 6px);
}
```
