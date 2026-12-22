## tokenizes: tokens

```
enter:paragraph[0,23] enter:chunk-text[0,22] enter:data[0,22] exit:data[0,22] exit:chunk-text[0,22] exit:paragraph[0,23] enter:line-ending-blank[23,24] exit:line-ending-blank[23,24] enter:html-flow[24,42] exit:html-flow[24,42] enter:line-ending-blank[42,43] exit:line-ending-blank[42,43] enter:paragraph[43,80] enter:chunk-text[43,79] enter:data[43,79] exit:data[43,79] exit:chunk-text[43,79] exit:paragraph[43,80] enter:line-ending-blank[80,81] exit:line-ending-blank[80,81] enter:code-indented[81,102] exit:code-indented[81,102] enter:line-ending-blank[102,103] exit:line-ending-blank[102,103] enter:paragraph[103,119] enter:chunk-text[103,118] enter:data[103,118] exit:data[103,118] exit:chunk-text[103,118] exit:paragraph[103,119] enter:line-ending-blank[119,120] exit:line-ending-blank[119,120] enter:code-indented[120,136] exit:code-indented[120,136] enter:line-ending-blank[136,137] exit:line-ending-blank[136,137] enter:paragraph[137,150] enter:chunk-text[137,149] enter:data[137,149] exit:data[137,149] exit:chunk-text[137,149] exit:paragraph[137,150] enter:line-ending-blank[150,151] exit:line-ending-blank[150,151] enter:html-flow[151,203] exit:html-flow[151,203] enter:line-ending-blank[203,204] exit:line-ending-blank[203,204] enter:paragraph[204,241] enter:chunk-text[204,240] enter:data[204,240] exit:data[204,240] exit:chunk-text[204,240] exit:paragraph[204,241] enter:line-ending-blank[241,242] exit:line-ending-blank[241,242] enter:html-flow[242,259] exit:html-flow[242,259] enter:line-ending-blank[259,260] exit:line-ending-blank[259,260] enter:paragraph[260,271] enter:chunk-text[260,270] enter:data[260,270] exit:data[260,270] exit:chunk-text[260,270] exit:paragraph[260,271] enter:line-ending-blank[271,272] exit:line-ending-blank[271,272] enter:html-flow[272,291] exit:html-flow[272,291] enter:line-ending-blank[291,292] exit:line-ending-blank[291,292] enter:paragraph[292,304] enter:chunk-text[292,303] enter:data[292,303] exit:data[292,303] exit:chunk-text[292,303] exit:paragraph[292,304] enter:line-ending-blank[304,305] exit:line-ending-blank[304,305] enter:code-indented[305,323] exit:code-indented[305,323] enter:line-ending-blank[323,324] exit:line-ending-blank[323,324] enter:paragraph[324,378] enter:chunk-text[324,377] enter:data[324,377] exit:data[324,377] exit:chunk-text[324,377] exit:paragraph[324,378] enter:line-ending-blank[378,379] exit:line-ending-blank[378,379] enter:html-flow[379,395] exit:html-flow[379,395] enter:line-ending-blank[395,396] exit:line-ending-blank[395,396] enter:paragraph[396,402] enter:chunk-text[396,401] enter:data[396,401] exit:data[396,401] exit:chunk-text[396,401] exit:paragraph[396,402] enter:line-ending-blank[402,403] exit:line-ending-blank[402,403] enter:code-indented[403,411] exit:code-indented[403,411] enter:line-ending-blank[411,413] exit:line-ending-blank[411,413] enter:paragraph[413,419] enter:chunk-text[413,418] enter:data[413,418] exit:data[413,418] exit:chunk-text[413,418] exit:paragraph[413,419] enter:line-ending-blank[419,420] exit:line-ending-blank[419,420] enter:html-flow[420,425] exit:html-flow[420,425] enter:line-ending-blank[425,426] exit:line-ending-blank[425,426] enter:html-flow[426,432] exit:html-flow[426,432] enter:line-ending-blank[432,433] exit:line-ending-blank[432,433] enter:html-flow[433,440] exit:html-flow[433,440] enter:line-ending-blank[440,441] exit:line-ending-blank[440,441] enter:html-flow[441,449] exit:html-flow[441,449] enter:line-ending-blank[449,450] exit:line-ending-blank[449,450] enter:html-flow[450,458] exit:html-flow[450,458] enter:line-ending-blank[458,459] exit:line-ending-blank[458,459] enter:html-flow[459,467] exit:html-flow[459,467] enter:line-ending-blank[467,468] exit:line-ending-blank[467,468] enter:html-flow[468,496] exit:html-flow[468,496] enter:line-ending-blank[496,497] exit:line-ending-blank[496,497] enter:html-flow[497,524] exit:html-flow[497,524] enter:line-ending-blank[524,525] exit:line-ending-blank[524,525] enter:html-flow[525,552] exit:html-flow[525,552] enter:line-ending-blank[552,553] exit:line-ending-blank[552,553] end=553
```

## parses: tree

```
Root[0,553]
  children[0]: Paragraph[0,23]
    children: Text[0,22] value="Here's a simple block:"
  children[1]: Html[24,42] value="<div>\n\tfoo\n</div>\n"
  children[2]: Paragraph[43,80]
    children: Text[43,79] value="This should be a code block, though:"
  children[3]: Code[81,102] value="<div>\n\tfoo\n</div>\n" indented
  children[4]: Paragraph[103,119]
    children: Text[103,118] value="As should this:"
  children[5]: Code[120,136] value="<div>foo</div>\n" indented
  children[6]: Paragraph[137,150]
    children: Text[137,149] value="Now, nested:"
  children[7]: Html[151,203] value="<div>\n\t<div>\n\t\t<div>\n\t\t\tfoo\n\t\t</div>\n\t</div>\n</div>\n"
  children[8]: Paragraph[204,241]
    children: Text[204,240] value="This should just be an HTML comment:"
  children[9]: Html[242,259] value="<!-- Comment -->\n"
  children[10]: Paragraph[260,271]
    children: Text[260,270] value="Multiline:"
  children[11]: Html[272,291] value="<!--\nBlah\nBlah\n-->\n"
  children[12]: Paragraph[292,304]
    children: Text[292,303] value="Code block:"
  children[13]: Code[305,323] value="<!-- Comment -->\n" indented
  children[14]: Paragraph[324,378]
    children: Text[324,377] value="Just plain comment, with trailing spaces on the line:"
  children[15]: Html[379,395] value="<!-- foo -->   \n"
  children[16]: Paragraph[396,402]
    children: Text[396,401] value="Code:"
  children[17]: Code[403,411] value="<hr />\n" indented
  children[18]: Paragraph[413,419]
    children: Text[413,418] value="Hr's:"
  children[19]: Html[420,425] value="<hr>\n"
  children[20]: Html[426,432] value="<hr/>\n"
  children[21]: Html[433,440] value="<hr />\n"
  children[22]: Html[441,449] value="<hr>   \n"
  children[23]: Html[450,458] value="<hr/>  \n"
  children[24]: Html[459,467] value="<hr /> \n"
  children[25]: Html[468,496] value="<hr class=\"foo\" id=\"bar\" />\n"
  children[26]: Html[497,524] value="<hr class=\"foo\" id=\"bar\"/>\n"
  children[27]: Html[525,552] value="<hr class=\"foo\" id=\"bar\" >\n"
```

## prints {"mode":"beautify"}: code

```
Here's a simple block:

<div>
	foo
</div>

This should be a code block, though:

    <div>
    	foo
    </div>

As should this:

    <div>foo</div>

Now, nested:

<div>
	<div>
		<div>
			foo
		</div>
	</div>
</div>

This should just be an HTML comment:

<!-- Comment -->

Multiline:

<!--
Blah
Blah
-->

Code block:

    <!-- Comment -->

Just plain comment, with trailing spaces on the line:

<!-- foo -->   

Code:

    <hr />

Hr's:

<hr>

<hr/>

<hr />

<hr>   

<hr/>  

<hr /> 

<hr class="foo" id="bar" />

<hr class="foo" id="bar"/>

<hr class="foo" id="bar" >

```

## prints {"mode":"copy"}: code

```
Here's a simple block:

<div>
	foo
</div>

This should be a code block, though:

	<div>
		foo
	</div>

As should this:

	<div>foo</div>

Now, nested:

<div>
	<div>
		<div>
			foo
		</div>
	</div>
</div>

This should just be an HTML comment:

<!-- Comment -->

Multiline:

<!--
Blah
Blah
-->

Code block:

	<!-- Comment -->

Just plain comment, with trailing spaces on the line:

<!-- foo -->   

Code:

	<hr />
	
Hr's:

<hr>

<hr/>

<hr />

<hr>   

<hr/>  

<hr /> 

<hr class="foo" id="bar" />

<hr class="foo" id="bar"/>

<hr class="foo" id="bar" >


```
