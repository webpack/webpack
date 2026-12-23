## tokenizes: tokens

```
enter:list-unordered[0,92] enter:list-item[0,42] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,21] enter:data[2,21] exit:data[2,21] exit:chunk-text[2,21] enter:chunk-text[23,41] enter:data[23,41] exit:data[23,41] exit:chunk-text[23,41] exit:list-item[0,42] enter:line-ending-blank[42,43] exit:line-ending-blank[42,43] enter:list-item[43,92] enter:list-item-prefix[43,44] enter:list-item-marker[43,44] exit:list-item-marker[43,44] exit:list-item-prefix[43,44] enter:chunk-text[47,66] enter:data[47,66] exit:data[47,66] exit:chunk-text[47,66] enter:chunk-text[71,91] enter:data[71,91] exit:data[71,91] exit:chunk-text[71,91] exit:list-item[43,92] exit:list-unordered[0,92] enter:line-ending-blank[92,93] exit:line-ending-blank[92,93] enter:paragraph[93,99] enter:chunk-text[93,98] enter:data[93,98] exit:data[93,98] exit:chunk-text[93,98] exit:paragraph[93,99] enter:line-ending-blank[99,100] exit:line-ending-blank[99,100] enter:code-indented[100,140] exit:code-indented[100,140] enter:line-ending-blank[140,141] exit:line-ending-blank[140,141] enter:paragraph[141,146] enter:chunk-text[141,145] enter:data[141,145] exit:data[141,145] exit:chunk-text[141,145] exit:paragraph[141,146] enter:line-ending-blank[146,147] exit:line-ending-blank[146,147] enter:code-indented[147,189] exit:code-indented[147,189] enter:line-ending-blank[189,190] exit:line-ending-blank[189,190] enter:paragraph[190,195] enter:chunk-text[190,194] enter:data[190,194] exit:data[190,194] exit:chunk-text[190,194] exit:paragraph[190,195] enter:line-ending-blank[195,196] exit:line-ending-blank[195,196] enter:code-indented[196,311] exit:code-indented[196,311] end=311
```

## parses: tree

```
Root[0,311]
  children[0]: List[0,92] spread
    children[0]: ListItem[0,42]
      children: Paragraph[2,42]
        children[0]: Text[2,21] value="this is a list item"
        children[1]: Text[21,22] value="\n"
        children[2]: Text[23,41] value="indented with tabs"
    children[1]: ListItem[43,92]
      children: Paragraph[47,92]
        children[0]: Text[47,66] value="this is a list item"
        children[1]: Text[66,67] value="\n"
        children[2]: Text[71,91] value="indented with spaces"
  children[1]: Paragraph[93,99]
    children: Text[93,98] value="Code:"
  children[2]: Code[100,140] value="this code block is indented by one tab\n" indented
  children[3]: Paragraph[141,146]
    children: Text[141,145] value="And:"
  children[4]: Code[147,189] value="\tthis code block is indented by two tabs\n" indented
  children[5]: Paragraph[190,195]
    children: Text[190,194] value="And:"
  children[6]: Code[196,311] value="+\tthis is an example list item\n\tindented with tabs\n\n+   this is an example list item\n    indented with spaces\n" indented
```

## prints {"mode":"beautify"}: code

```
+ this is a list item
  indented with tabs

+ this is a list item
  indented with spaces

Code:

    this code block is indented by one tab

And:

    	this code block is indented by two tabs

And:

    +	this is an example list item
    	indented with tabs

    +   this is an example list item
        indented with spaces
```

## prints {"mode":"copy"}: code

```
+	this is a list item
	indented with tabs

+   this is a list item
    indented with spaces

Code:

	this code block is indented by one tab

And:

		this code block is indented by two tabs

And:

	+	this is an example list item
		indented with tabs
	
	+   this is an example list item
	    indented with spaces

```
