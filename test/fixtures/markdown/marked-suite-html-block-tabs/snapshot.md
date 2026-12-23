## tokenizes: tokens

```
enter:html-flow[0,6] exit:html-flow[0,6] enter:line-ending-blank[6,7] exit:line-ending-blank[6,7] enter:html-flow[7,17] exit:html-flow[7,17] enter:line-ending-blank[17,18] exit:line-ending-blank[17,18] enter:html-flow[18,30] exit:html-flow[18,30] enter:line-ending-blank[30,31] exit:line-ending-blank[30,31] enter:html-flow[31,43] exit:html-flow[31,43] enter:line-ending-blank[43,44] exit:line-ending-blank[43,44] enter:html-flow[44,50] exit:html-flow[44,50] enter:line-ending-blank[50,51] exit:line-ending-blank[50,51] enter:paragraph[51,55] enter:chunk-text[51,54] enter:data[51,54] exit:data[51,54] exit:chunk-text[51,54] exit:paragraph[51,55] enter:html-flow[55,71] exit:html-flow[55,71] enter:line-ending-blank[71,72] exit:line-ending-blank[71,72] enter:list-unordered[72,76] enter:list-item[72,76] enter:list-item-prefix[72,73] enter:list-item-marker[72,73] exit:list-item-marker[72,73] exit:list-item-prefix[72,73] enter:chunk-text[74,75] enter:data[74,75] exit:data[74,75] exit:chunk-text[74,75] exit:list-item[72,76] exit:list-unordered[72,76] enter:html-flow[76,84] exit:html-flow[76,84] end=84
```

## parses: tree

```
Root[0,84]
  children[0]: Html[0,6] value="<z\ta>\n"
  children[1]: Html[7,17] value="<z\ta=\"b\">\n"
  children[2]: Html[18,30] value="<z a=\"b\"\tc>\n"
  children[3]: Html[31,43] value="<z\ta\t=\t\"b\">\n"
  children[4]: Html[44,50] value="<z\t/>\n"
  children[5]: Paragraph[51,55]
    children: Text[51,54] value="foo"
  children[6]: Html[55,71] value="<div\tclass=\"a\">\n"
  children[7]: List[72,76]
    children: ListItem[72,76]
      children: Paragraph[74,76]
        children: Text[74,75] value="a"
  children[8]: Html[76,84] value="<div\tb>\n"
```

## prints {"mode":"beautify"}: code

```
<z	a>

<z	a="b">

<z a="b"	c>

<z	a	=	"b">

<z	/>

foo

<div	class="a">

- a

<div	b>

```

## prints {"mode":"copy"}: code

```
<z	a>

<z	a="b">

<z a="b"	c>

<z	a	=	"b">

<z	/>

foo
<div	class="a">

- a
<div	b>

```
