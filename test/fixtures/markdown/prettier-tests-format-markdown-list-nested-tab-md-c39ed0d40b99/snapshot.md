## tokenizes: tokens

```
enter:atx-heading[0,38] enter:atx-heading-sequence[0,1] exit:atx-heading-sequence[0,1] enter:atx-heading-text[2,37] enter:chunk-text[2,37] enter:data[2,34] exit:data[2,34] enter:code-text[34,37] enter:code-text-sequence[34,35] exit:code-text-sequence[34,35] enter:code-text-data[35,36] exit:code-text-data[35,36] enter:code-text-sequence[36,37] exit:code-text-sequence[36,37] exit:code-text[34,37] exit:chunk-text[2,37] exit:atx-heading-text[2,37] exit:atx-heading[0,38] enter:list-unordered[38,184] enter:list-item[38,62] enter:list-item-prefix[38,39] enter:list-item-marker[38,39] exit:list-item-marker[38,39] exit:list-item-prefix[38,39] enter:chunk-text[40,61] enter:data[40,61] exit:data[40,61] exit:chunk-text[40,61] exit:list-item[38,62] enter:list-item[62,184] enter:list-item-prefix[62,63] enter:list-item-marker[62,63] exit:list-item-marker[62,63] exit:list-item-prefix[62,63] enter:chunk-text[64,85] enter:data[64,85] exit:data[64,85] exit:chunk-text[64,85] enter:list-unordered[86,184] enter:list-item[86,108] enter:list-item-prefix[87,88] enter:list-item-marker[87,88] exit:list-item-marker[87,88] exit:list-item-prefix[87,88] enter:chunk-text[89,107] enter:data[89,107] exit:data[89,107] exit:chunk-text[89,107] exit:list-item[86,108] enter:list-item[108,184] enter:list-item-prefix[109,110] enter:list-item-marker[109,110] exit:list-item-marker[109,110] exit:list-item-prefix[109,110] enter:chunk-text[111,129] enter:data[111,129] exit:data[111,129] exit:chunk-text[111,129] enter:list-unordered[131,184] enter:list-item[131,157] enter:list-item-prefix[132,133] enter:list-item-marker[132,133] exit:list-item-marker[132,133] exit:list-item-prefix[132,133] enter:chunk-text[134,156] enter:data[134,156] exit:data[134,156] exit:chunk-text[134,156] exit:list-item[131,157] enter:list-item[158,184] enter:list-item-prefix[159,160] enter:list-item-marker[159,160] exit:list-item-marker[159,160] exit:list-item-prefix[159,160] enter:chunk-text[161,183] enter:data[161,183] exit:data[161,183] exit:chunk-text[161,183] exit:list-item[158,184] exit:list-unordered[131,184] exit:list-item[108,184] exit:list-unordered[86,184] exit:list-item[62,184] exit:list-unordered[38,184] enter:line-ending-blank[184,185] exit:line-ending-blank[184,185] enter:atx-heading[185,223] enter:atx-heading-sequence[185,186] exit:atx-heading-sequence[185,186] enter:atx-heading-text[187,222] enter:chunk-text[187,222] enter:data[187,219] exit:data[187,219] enter:code-text[219,222] enter:code-text-sequence[219,220] exit:code-text-sequence[219,220] enter:code-text-data[220,221] exit:code-text-data[220,221] enter:code-text-sequence[221,222] exit:code-text-sequence[221,222] exit:code-text[219,222] exit:chunk-text[187,222] exit:atx-heading-text[187,222] exit:atx-heading[185,223] enter:list-unordered[223,375] enter:list-item[223,247] enter:list-item-prefix[223,224] enter:list-item-marker[223,224] exit:list-item-marker[223,224] exit:list-item-prefix[223,224] enter:chunk-text[225,246] enter:data[225,246] exit:data[225,246] exit:chunk-text[225,246] exit:list-item[223,247] enter:list-item[247,375] enter:list-item-prefix[247,248] enter:list-item-marker[247,248] exit:list-item-marker[247,248] exit:list-item-prefix[247,248] enter:chunk-text[249,270] enter:data[249,270] exit:data[249,270] exit:chunk-text[249,270] enter:list-unordered[271,375] enter:list-item[271,293] enter:list-item-prefix[272,273] enter:list-item-marker[272,273] exit:list-item-marker[272,273] exit:list-item-prefix[272,273] enter:chunk-text[274,292] enter:data[274,292] exit:data[274,292] exit:chunk-text[274,292] exit:list-item[271,293] enter:list-item[293,375] enter:list-item-prefix[294,295] enter:list-item-marker[294,295] exit:list-item-marker[294,295] exit:list-item-prefix[294,295] enter:chunk-text[296,314] enter:data[296,314] exit:data[296,314] exit:chunk-text[296,314] enter:list-unordered[319,375] enter:list-item[319,345] enter:list-item-prefix[320,321] enter:list-item-marker[320,321] exit:list-item-marker[320,321] exit:list-item-prefix[320,321] enter:chunk-text[322,344] enter:data[322,344] exit:data[322,344] exit:chunk-text[322,344] exit:list-item[319,345] enter:list-item[349,375] enter:list-item-prefix[350,351] enter:list-item-marker[350,351] exit:list-item-marker[350,351] exit:list-item-prefix[350,351] enter:chunk-text[352,374] enter:data[352,374] exit:data[352,374] exit:chunk-text[352,374] exit:list-item[349,375] exit:list-unordered[319,375] exit:list-item[293,375] exit:list-unordered[271,375] exit:list-item[247,375] exit:list-unordered[223,375] end=375
```

## parses: tree

```
Root[0,375]
  children[0]: Heading[0,38] value=1
    children[0]: Text[2,34] value="List with 1 tab indentation and "
    children[1]: InlineCode[34,37] value="-"
  children[1]: List[38,184]
    children[0]: ListItem[38,62]
      children: Paragraph[40,62]
        children: Text[40,61] value="Top level list item 1"
    children[1]: ListItem[62,184]
      children[0]: Paragraph[64,86]
        children: Text[64,85] value="Top level list item 2"
      children[1]: List[86,184]
        children[0]: ListItem[86,108]
          children: Paragraph[89,108]
            children: Text[89,107] value="Nested List item 1"
        children[1]: ListItem[108,184]
          children[0]: Paragraph[111,130]
            children: Text[111,129] value="Nested List item 2"
          children[1]: List[131,184]
            children[0]: ListItem[131,157]
              children: Paragraph[134,157]
                children: Text[134,156] value="Sub-Nested List item 1"
            children[1]: ListItem[158,184]
              children: Paragraph[161,184]
                children: Text[161,183] value="Sub-Nested List item 2"
  children[2]: Heading[185,223] value=1
    children[0]: Text[187,219] value="List with 1 tab indentation and "
    children[1]: InlineCode[219,222] value="*"
  children[3]: List[223,375]
    children[0]: ListItem[223,247]
      children: Paragraph[225,247]
        children: Text[225,246] value="Top level list item 1"
    children[1]: ListItem[247,375]
      children[0]: Paragraph[249,271]
        children: Text[249,270] value="Top level list item 2"
      children[1]: List[271,375]
        children[0]: ListItem[271,293]
          children: Paragraph[274,293]
            children: Text[274,292] value="Nested List item 1"
        children[1]: ListItem[293,375]
          children[0]: Paragraph[296,315]
            children: Text[296,314] value="Nested List item 2"
          children[1]: List[319,375]
            children[0]: ListItem[319,345]
              children: Paragraph[322,345]
                children: Text[322,344] value="Sub-Nested List item 1"
            children[1]: ListItem[349,375]
              children: Paragraph[352,375]
                children: Text[352,374] value="Sub-Nested List item 2"
```

## prints {"mode":"beautify"}: code

```
# List with 1 tab indentation and `-`

- Top level list item 1
- Top level list item 2
  - Nested List item 1
  - Nested List item 2
    - Sub-Nested List item 1
    - Sub-Nested List item 2

# List with 1 tab indentation and `*`

* Top level list item 1
* Top level list item 2
  - Nested List item 1
  - Nested List item 2
    - Sub-Nested List item 1
    - Sub-Nested List item 2
```

## prints {"mode":"copy"}: code

```
# List with 1 tab indentation and `-`
- Top level list item 1
- Top level list item 2
	- Nested List item 1
	- Nested List item 2
		- Sub-Nested List item 1
		- Sub-Nested List item 2

# List with 1 tab indentation and `*`
* Top level list item 1
* Top level list item 2
	* Nested List item 1
	* Nested List item 2
    	* Sub-Nested List item 1
    	* Sub-Nested List item 2

```
