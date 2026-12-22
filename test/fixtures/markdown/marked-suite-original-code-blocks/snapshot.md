## tokenizes: tokens

```
enter:code-indented[0,30] exit:code-indented[0,30] enter:line-ending-blank[30,32] exit:line-ending-blank[30,32] enter:paragraph[32,46] enter:chunk-text[32,45] enter:data[32,45] exit:data[32,45] exit:chunk-text[32,45] exit:paragraph[32,46] enter:line-ending-blank[46,47] exit:line-ending-blank[46,47] enter:code-indented[47,81] exit:code-indented[47,81] enter:line-ending-blank[81,82] exit:line-ending-blank[81,82] enter:paragraph[82,96] enter:chunk-text[82,95] enter:data[82,95] exit:data[82,95] exit:chunk-text[82,95] exit:paragraph[82,96] enter:line-ending-blank[96,97] exit:line-ending-blank[96,97] enter:code-indented[97,155] exit:code-indented[97,155] enter:line-ending-blank[155,156] exit:line-ending-blank[155,156] enter:paragraph[156,170] enter:chunk-text[156,169] enter:data[156,169] exit:data[156,169] exit:chunk-text[156,169] exit:paragraph[156,170] enter:line-ending-blank[170,171] exit:line-ending-blank[170,171] enter:code-indented[171,200] exit:code-indented[171,200] end=200
```

## parses: tree

```
Root[0,200]
  children[0]: Code[0,30] value="code block on the first line\n" indented
  children[1]: Paragraph[32,46]
    children: Text[32,45] value="Regular text."
  children[2]: Code[47,81] value="code block indented by spaces\n" indented
  children[3]: Paragraph[82,96]
    children: Text[82,95] value="Regular text."
  children[4]: Code[97,155] value="the lines in this block  \nall contain trailing spaces  \n" indented
  children[5]: Paragraph[156,170]
    children: Text[156,169] value="Regular Text."
  children[6]: Code[171,200] value="code block on the last line\n" indented
```

## prints {"mode":"beautify"}: code

```
    code block on the first line

Regular text.

    code block indented by spaces

Regular text.

    the lines in this block  
    all contain trailing spaces  

Regular Text.

    code block on the last line
```

## prints {"mode":"copy"}: code

```
	code block on the first line
	
Regular text.

    code block indented by spaces

Regular text.

	the lines in this block  
	all contain trailing spaces  

Regular Text.

	code block on the last line

```
