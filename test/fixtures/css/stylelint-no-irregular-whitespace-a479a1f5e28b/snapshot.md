## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,8] comment[8,65|10,63|8,10]/* whitespace[65,67] ident[67,75] colon[75,76] whitespace[76,77] comment[77,134|79,132|77,79]/* whitespace[134,136] ident[136,137] whitespace[137,138] comment[138,195|140,193|138,140]/* whitespace[195,197] dimension[197,204|197,198|198,204]integer whitespace[204,206] comment[206,263|208,261|206,208]/* whitespace[263,265] function[265,270|265,269] dimension[270,274|270,271|271,274]integer delim[274,275] whitespace[275,276] dimension[276,279|276,277|277,279]integer right-parenthesis[279,280] semicolon[280,281] whitespace[281,282] right-curly-bracket[282,283] end=283
```

## parses: tree

```
Stylesheet[0,283]
  rules: QualifiedRule[0,283] block[5,283]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[67,280] name="padding " name[67,75] value[136,280]
      value[0]: Ident[136,137] value=" "
      value[1]: Whitespace[137,138] value=" "
      value[2]: Whitespace[195,197] value="\n\t"
      value[3]: Dimension[197,204] name="px 2px" value=1 integer name[198,204] value[197,198]
      value[4]: Whitespace[204,206] value="\n\t"
      value[5]: Whitespace[263,265] value="\n\t"
      value[6]: Function[265,280] name="calc" name[265,269]
        value[0]: Dimension[270,274] name="px " value=5 integer name[271,274] value[270,271]
        value[1]: Delim[274,275] value="+"
        value[2]: Whitespace[275,276] value=" "
        value[3]: Dimension[276,279] name="px" value=6 integer name[277,279] value[276,277]
```

## prints {"mode":"beautify"}: code

```
.foo {
  /* stylelint-disable-next-line no-irregular-whitespace */
  padding : /* stylelint-disable-next-line no-irregular-whitespace */  
      /* stylelint-disable-next-line no-irregular-whitespace */ 1px 2px
      /* stylelint-disable-next-line no-irregular-whitespace */ calc(5px + 6px);
}

```

## prints {"mode":"minify"}: code

```
.foo{padding :  1px 2px calc(5px + 6px)}
```

## prints {"mode":"copy"}: code

```
.foo {
	/* stylelint-disable-next-line no-irregular-whitespace */
	padding : /* stylelint-disable-next-line no-irregular-whitespace */
	  /* stylelint-disable-next-line no-irregular-whitespace */
	1px 2px
	/* stylelint-disable-next-line no-irregular-whitespace */
	calc(5px + 6px);
}
```
