## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:paragraph[1,38] enter:chunk-text[1,37] enter:data[1,37] exit:data[1,37] exit:chunk-text[1,37] exit:paragraph[1,38] enter:line-ending-blank[38,39] exit:line-ending-blank[38,39] enter:paragraph[39,76] enter:chunk-text[39,75] enter:data[39,75] exit:data[39,75] exit:chunk-text[39,75] exit:paragraph[39,76] enter:line-ending-blank[76,77] exit:line-ending-blank[76,77] enter:paragraph[77,90] enter:chunk-text[77,89] enter:data[77,89] exit:data[77,89] exit:chunk-text[77,89] exit:paragraph[77,90] enter:line-ending-blank[90,91] exit:line-ending-blank[90,91] enter:paragraph[91,98] enter:chunk-text[91,97] enter:data[91,97] exit:data[91,97] exit:chunk-text[91,97] exit:paragraph[91,98] enter:line-ending-blank[98,99] exit:line-ending-blank[98,99] enter:paragraph[99,106] enter:chunk-text[99,105] enter:data[99,105] exit:data[99,105] exit:chunk-text[99,105] exit:paragraph[99,106] enter:line-ending-blank[106,107] exit:line-ending-blank[106,107] enter:paragraph[107,157] enter:chunk-text[107,156] enter:data[107,116] exit:data[107,116] enter:data[116,123] exit:data[116,123] enter:data[123,156] exit:data[123,156] exit:chunk-text[107,156] exit:paragraph[107,157] enter:line-ending-blank[157,158] exit:line-ending-blank[157,158] enter:paragraph[158,219] enter:chunk-text[158,218] enter:data[158,207] exit:data[158,207] enter:data[207,214] exit:data[207,214] enter:data[214,218] exit:data[214,218] exit:chunk-text[158,218] exit:paragraph[158,219] enter:line-ending-blank[219,220] exit:line-ending-blank[219,220] enter:paragraph[220,266] enter:chunk-text[220,265] enter:data[220,237] exit:data[220,237] enter:link[237,264] enter:label-link[237,243] enter:label-marker[237,238] exit:label-marker[237,238] enter:label-text[238,242] enter:chunk-text[238,242] enter:data[238,242] exit:data[238,242] exit:chunk-text[238,242] exit:label-text[238,242] enter:label-marker[242,243] exit:label-marker[242,243] exit:label-link[237,243] enter:resource[243,264] enter:resource-destination[244,263] exit:resource-destination[244,263] exit:resource[243,264] exit:link[237,264] enter:data[264,265] exit:data[264,265] exit:chunk-text[220,265] exit:paragraph[220,266] enter:line-ending-blank[266,267] exit:line-ending-blank[266,267] enter:paragraph[267,315] enter:chunk-text[267,314] enter:data[267,284] exit:data[267,284] enter:link[284,313] enter:label-link[284,290] enter:label-marker[284,285] exit:label-marker[284,285] enter:label-text[285,289] enter:chunk-text[285,289] enter:data[285,289] exit:data[285,289] exit:chunk-text[285,289] exit:label-text[285,289] enter:label-marker[289,290] exit:label-marker[289,290] exit:label-link[284,290] enter:resource[290,313] enter:resource-destination[292,311] exit:resource-destination[292,311] exit:resource[290,313] exit:link[284,313] enter:data[313,314] exit:data[313,314] exit:chunk-text[267,314] exit:paragraph[267,315] enter:line-ending-blank[315,316] exit:line-ending-blank[315,316] enter:line-ending-blank[316,317] exit:line-ending-blank[316,317] enter:paragraph[317,383] enter:chunk-text[317,382] enter:data[317,354] exit:data[317,354] enter:data[354,382] exit:data[354,382] exit:chunk-text[317,382] exit:paragraph[317,383] end=383
```

## parses: tree

```
Root[0,383]
  children[0]: Paragraph[1,38]
    children: Text[1,37] value="AT&T has an ampersand in their name."
  children[1]: Paragraph[39,76]
    children[0]: Text[39,41] value="AT"
    children[1]: Text[41,46] value="&"
    children[2]: Text[46,75] value="T is another way to write it."
  children[2]: Paragraph[77,90]
    children: Text[77,89] value="This & that."
  children[3]: Paragraph[91,98]
    children: Text[91,97] value="4 < 5."
  children[4]: Paragraph[99,106]
    children: Text[99,105] value="6 > 5."
  children[5]: Paragraph[107,157]
    children[0]: Text[107,123] value="Here's a [link] "
    children[1]: LinkReference[123,126] name="1" value="1"
      children: Text[124,125] value="1"
    children[2]: Text[126,156] value=" with an ampersand in the URL."
  children[6]: Paragraph[158,219]
    children[0]: Text[158,214] value="Here's a link with an amersand in the link text: [AT&T] "
    children[1]: LinkReference[214,217] name="2" value="2"
      children: Text[215,216] value="2"
    children[2]: Text[217,218] value="."
  children[7]: Paragraph[220,266]
    children[0]: Text[220,237] value="Here's an inline "
    children[1]: Link[237,264] url[244,263]
      children: Text[238,242] value="link"
    children[2]: Text[264,265] value="."
  children[8]: Paragraph[267,315]
    children[0]: Text[267,284] value="Here's an inline "
    children[1]: Link[284,313] url[292,311]
      children: Text[285,289] value="link"
    children[2]: Text[313,314] value="."
  children[9]: Definition[317,354] name="1" value="1" url[322,353]
  children[10]: Definition[354,383] name="2" value="2" url[359,374] title[377,381]
```

## prints {"mode":"beautify"}: code

```
AT&T has an ampersand in their name.

AT&amp;T is another way to write it.

This & that.

4 < 5.

6 > 5.

Here's a [link] [1] with an ampersand in the URL.

Here's a link with an amersand in the link text: [AT&T] [2].

Here's an inline [link](/script?foo=1&amp;bar=2).

Here's an inline [link](/script?foo=1&amp;bar=2).

[1]: http://example.com/?foo=1&amp;bar=2

[2]: http://att.com/ "AT&amp;T"
```

## prints {"mode":"copy"}: code

```

AT&T has an ampersand in their name.

AT&amp;T is another way to write it.

This & that.

4 < 5.

6 > 5.

Here's a [link] [1] with an ampersand in the URL.

Here's a link with an amersand in the link text: [AT&T] [2].

Here's an inline [link](/script?foo=1&bar=2).

Here's an inline [link](</script?foo=1&bar=2>).


[1]: http://example.com/?foo=1&bar=2
[2]: http://att.com/  "AT&T"

```
