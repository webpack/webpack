## tokenizes: tokens

```
enter:paragraph[0,29] enter:chunk-text[0,28] enter:data[0,6] exit:data[0,6] enter:autolink[6,27] enter:autolink-protocol[7,26] exit:autolink-protocol[7,26] exit:autolink[6,27] enter:data[27,28] exit:data[27,28] exit:chunk-text[0,28] exit:paragraph[0,29] enter:line-ending-blank[29,30] exit:line-ending-blank[29,30] enter:paragraph[30,83] enter:chunk-text[30,82] enter:data[30,49] exit:data[30,49] enter:autolink[49,82] enter:autolink-protocol[50,81] exit:autolink-protocol[50,81] exit:autolink[49,82] exit:chunk-text[30,82] exit:paragraph[30,83] enter:line-ending-blank[83,84] exit:line-ending-blank[83,84] enter:list-unordered[84,134] enter:list-item[84,97] enter:list-item-prefix[84,85] enter:list-item-marker[84,85] exit:list-item-marker[84,85] exit:list-item-prefix[84,85] enter:chunk-text[86,96] enter:data[86,96] exit:data[86,96] exit:chunk-text[86,96] exit:list-item[84,97] enter:list-item[97,121] enter:list-item-prefix[97,98] enter:list-item-marker[97,98] exit:list-item-marker[97,98] exit:list-item-prefix[97,98] enter:chunk-text[99,120] enter:autolink[99,120] enter:autolink-protocol[100,119] exit:autolink-protocol[100,119] exit:autolink[99,120] exit:chunk-text[99,120] exit:list-item[97,121] enter:list-item[121,134] enter:list-item-prefix[121,122] enter:list-item-marker[121,122] exit:list-item-marker[121,122] exit:list-item-prefix[121,122] enter:chunk-text[123,133] enter:data[123,133] exit:data[123,133] exit:chunk-text[123,133] exit:list-item[121,134] exit:list-unordered[84,134] enter:line-ending-blank[134,135] exit:line-ending-blank[134,135] enter:block-quote[135,172] enter:block-quote-prefix[135,137] exit:block-quote-prefix[135,137] enter:chunk-text[137,171] enter:data[137,150] exit:data[137,150] enter:autolink[150,171] enter:autolink-protocol[151,170] exit:autolink-protocol[151,170] exit:autolink[150,171] exit:chunk-text[137,171] exit:block-quote[135,172] enter:line-ending-blank[172,173] exit:line-ending-blank[172,173] enter:paragraph[173,231] enter:chunk-text[173,230] enter:data[173,207] exit:data[173,207] enter:code-text[207,230] enter:code-text-sequence[207,208] exit:code-text-sequence[207,208] enter:code-text-data[208,229] exit:code-text-data[208,229] enter:code-text-sequence[229,230] exit:code-text-sequence[229,230] exit:code-text[207,230] exit:chunk-text[173,230] exit:paragraph[173,231] enter:line-ending-blank[231,232] exit:line-ending-blank[231,232] enter:code-indented[232,264] exit:code-indented[232,264] end=264
```

## parses: tree

```
Root[0,264]
  children[0]: Paragraph[0,29]
    children[0]: Text[0,6] value="Link: "
    children[1]: Link[6,27] autolink url[7,26]
      children: Text[7,26] value="http://example.com/"
    children[2]: Text[27,28] value="."
  children[1]: Paragraph[30,83]
    children[0]: Text[30,49] value="With an ampersand: "
    children[1]: Link[49,82] autolink url[50,81]
      children: Text[50,81] value="http://example.com/?foo=1&bar=2"
  children[2]: List[84,134]
    children[0]: ListItem[84,97]
      children: Paragraph[86,97]
        children: Text[86,96] value="In a list?"
    children[1]: ListItem[97,121]
      children: Paragraph[99,121]
        children: Link[99,120] autolink url[100,119]
          children: Text[100,119] value="http://example.com/"
    children[2]: ListItem[121,134]
      children: Paragraph[123,134]
        children: Text[123,133] value="It should."
  children[3]: Blockquote[135,172]
    children: Paragraph[137,172]
      children[0]: Text[137,150] value="Blockquoted: "
      children[1]: Link[150,171] autolink url[151,170]
        children: Text[151,170] value="http://example.com/"
  children[4]: Paragraph[173,231]
    children[0]: Text[173,207] value="Auto-links should not occur here: "
    children[1]: InlineCode[207,230] value="<http://example.com/>"
  children[5]: Code[232,264] value="or here: <http://example.com/>\n" indented
```

## prints {"mode":"beautify"}: code

```
Link: <http://example.com/>.

With an ampersand: <http://example.com/?foo=1&bar=2>

* In a list?
* <http://example.com/>
* It should.

> Blockquoted: <http://example.com/>

Auto-links should not occur here: `<http://example.com/>`

    or here: <http://example.com/>
```

## prints {"mode":"copy"}: code

```
Link: <http://example.com/>.

With an ampersand: <http://example.com/?foo=1&bar=2>

* In a list?
* <http://example.com/>
* It should.

> Blockquoted: <http://example.com/>

Auto-links should not occur here: `<http://example.com/>`

	or here: <http://example.com/>

```
