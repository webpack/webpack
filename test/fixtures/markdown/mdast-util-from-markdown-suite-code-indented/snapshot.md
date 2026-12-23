## tokenizes: tokens

```
enter:code-indented[0,43] exit:code-indented[0,43] enter:paragraph[43,61] enter:chunk-text[43,60] enter:data[43,60] exit:data[43,60] exit:chunk-text[43,60] exit:paragraph[43,61] enter:line-ending-blank[61,62] exit:line-ending-blank[61,62] enter:code-indented[62,87] exit:code-indented[62,87] enter:line-ending-blank[87,88] exit:line-ending-blank[87,88] enter:paragraph[88,98] enter:chunk-text[88,97] enter:data[88,97] exit:data[88,97] exit:chunk-text[88,97] exit:paragraph[88,98] enter:line-ending-blank[98,99] exit:line-ending-blank[98,99] enter:code-indented[99,146] exit:code-indented[99,146] enter:line-ending-blank[146,147] exit:line-ending-blank[146,147] enter:paragraph[147,157] enter:chunk-text[147,156] enter:data[147,156] exit:data[147,156] exit:chunk-text[147,156] exit:paragraph[147,157] enter:line-ending-blank[157,158] exit:line-ending-blank[157,158] enter:code-indented[158,165] exit:code-indented[158,165] end=165
```

## parses: tree

```
Root[0,165]
  children[0]: Code[0,43] value="indented code\n\n\nmore indented code\n" indented
  children[1]: Paragraph[43,61]
    children: Text[43,60] value="Not indented code"
  children[2]: Code[62,87] value="  more\n   indent\n" indented
  children[3]: Paragraph[88,98]
    children: Text[88,97] value="Not code."
  children[4]: Code[99,146] value="tabs\nand mixed with spaces\n  extra spaces\n" indented
  children[5]: Paragraph[147,157]
    children: Text[147,156] value="Not code."
  children[6]: Code[158,165] value="a tab\n" indented
```

## prints {"mode":"beautify"}: code

```
    indented code


    more indented code

Not indented code

      more
       indent

Not code.

    tabs
    and mixed with spaces
      extra spaces

Not code.

    a tab
```

## prints {"mode":"copy"}: code

```
    indented code


    more indented code
Not indented code

      more
       indent

Not code.

	tabs
  	and mixed with spaces
	  extra spaces

Not code.

	a tab

```
