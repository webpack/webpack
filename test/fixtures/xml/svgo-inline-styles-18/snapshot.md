## tokenizes: tokens

```
comment[0,38|2,36|0,2]<? text[38,39] comment[39,133|43,130|39,43]<!-- text[133,134] attr[139,146|148,151|147,148|151,152]" attr[153,155|157,161|156,157|161,162]" attr[163,168|170,196|169,170|196,197]" attr[198,209|211,239|210,211|239,240]" attr[241,242|244,247|243,244|247,248]" attr[249,250|252,255|251,252|255,256]" attr[259,266|268,277|267,268|277,278]" attr[279,284|286,318|285,286|318,319]" attr[320,329|331,339|330,331|339,340]" open[134,341|135,138] text[341,342] attr[349,353|355,363|354,355|363,364]" open[342,365|343,348] text[365,387] close[387,395|389,394] text[395,396] open[396,399|397,398] text[399,401] attr[407,412|414,417|413,414|417,418]" attr[419,420|422,820|421,422|820,821]" open[401,823|402,406|821,822]/ text[823,825] attr[831,836|838,841|837,838|841,842]" attr[843,844|846,975|845,846|975,976]" open[825,978|826,830|976,977]/ text[978,979] close[979,983|981,982] text[983,984] close[984,990|986,989] text[990,991] end=991
```

## parses: tree

```
Document[0,991]
  childNodes[0]: ProcessingInstruction[0,38] name="xml" value="version=\"1.0\" encoding=\"utf-8\""
  childNodes[1]: Comment[39,133] value=" Generator: Adobe Illustrator 21.1.0, SVG Export Plug-In . SVG Version: 6.00 Build 0)  "
  childNodes[2]: Element[134,990] name="svg" name[135,138] content[341,984] startTag[134,341] endTag[984,990]
    attributes[0]: Attribute[139,152] name="version" value="1.1" name[139,146] value[148,151]
    attributes[1]: Attribute[153,162] name="id" value="Logo" name[153,155] value[157,161]
    attributes[2]: Attribute[163,197] name="xmlns" value="http://www.w3.org/2000/svg" name[163,168] value[170,196]
    attributes[3]: Attribute[198,240] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[198,209] value[211,239]
    attributes[4]: Attribute[241,248] name="x" value="0px" name[241,242] value[244,247]
    attributes[5]: Attribute[249,256] name="y" value="0px" name[249,250] value[252,255]
    attributes[6]: Attribute[259,278] name="viewBox" value="0 0 24 24" name[259,266] value[268,277]
    attributes[7]: Attribute[279,319] name="style" value="enable-background:new 0 0 24 24;" name[279,284] value[286,318]
    attributes[8]: Attribute[320,340] name="xml:space" value="preserve" name[320,329] value[331,339]
    childNodes[0]: Text[341,342] value="\n"
    childNodes[1]: Element[342,395] name="style" name[343,348] content[365,387] startTag[342,365] endTag[387,395]
      attributes: Attribute[349,364] name="type" value="text/css" name[349,353] value[355,363]
      childNodes: Text[365,387] value="\n\t.st0{fill:#D1DAE5;}\n"
    childNodes[2]: Text[395,396] value="\n"
    childNodes[3]: Element[396,983] name="g" name[397,398] content[399,979] startTag[396,399] endTag[979,983]
      childNodes[0]: Text[399,401] value="\n\t"
      childNodes[1]: Element[401,823] name="path" selfClosing name[402,406] content[823,823] startTag[401,823]
        attributes[0]: Attribute[407,418] name="class" value="st0" name[407,412] value[414,417]
        attributes[1]: Attribute[419,821] name="d" value="M16.9,12.3c0-0.1,0.1-0.2,0.1-0.3c0,0,0-0.1,0-0.1c0-0.1,0-0.2,0-0.2c0,0,0,0,0,0c0-0.1-0.1-0.2-0.2-0.3   c0,0,0-0.1,0-0.1c0,0,0,0,0,0c0,0,0,0,0,0l-3.5-3.5c-0.4-0.4-1-0.4-1.4,0s-0.4,1,0,1.4l1.8,1.8H7.5c-0.6,0-1,0.4-1,1s0.4,1,1,1h6.1   l-1.9,1.9c-0.4,0.4-0.4,1,0,1.4c0.2,0.2,0.5,0.3,0.7,0.3c0.3,0,0.5-0.1,0.7-0.3l3.6-3.6c0,0,0,0,0,0c0.1-0.1,0.2-0.2,0.2-0.3   c0,0,0,0,0,0C16.9,12.3,16.9,12.3,16.9,12.3z" name[419,420] value[422,820]
      childNodes[2]: Text[823,825] value="\n\t"
      childNodes[3]: Element[825,978] name="path" selfClosing name[826,830] content[978,978] startTag[825,978]
        attributes[0]: Attribute[831,842] name="class" value="st0" name[831,836] value[838,841]
        attributes[1]: Attribute[843,976] name="d" value="M12,0C5.4,0,0,5.4,0,12s5.4,12,12,12s12-5.4,12-12S18.6,0,12,0z M12,22C6.5,22,2,17.5,2,12S6.5,2,12,2   s10,4.5,10,10S17.5,22,12,22z" name[843,844] value[846,975]
      childNodes[4]: Text[978,979] value="\n"
    childNodes[4]: Text[983,984] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="utf-8"?><!-- Generator: Adobe Illustrator 21.1.0, SVG Export Plug-In . SVG Version: 6.00 Build 0)  --><svg
  version="1.1" id="Logo" xmlns="http://www.w3.org/2000/svg"
  xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 24 24"
  style="enable-background:new 0 0 24 24;" xml:space="preserve"
>
<style type="text/css">
	.st0{fill:#D1DAE5;}
</style>
<g>
	<path
  class="st0"
  d="M16.9,12.3c0-0.1,0.1-0.2,0.1-0.3c0,0,0-0.1,0-0.1c0-0.1,0-0.2,0-0.2c0,0,0,0,0,0c0-0.1-0.1-0.2-0.2-0.3
		c0,0,0-0.1,0-0.1c0,0,0,0,0,0c0,0,0,0,0,0l-3.5-3.5c-0.4-0.4-1-0.4-1.4,0s-0.4,1,0,1.4l1.8,1.8H7.5c-0.6,0-1,0.4-1,1s0.4,1,1,1h6.1
		l-1.9,1.9c-0.4,0.4-0.4,1,0,1.4c0.2,0.2,0.5,0.3,0.7,0.3c0.3,0,0.5-0.1,0.7-0.3l3.6-3.6c0,0,0,0,0,0c0.1-0.1,0.2-0.2,0.2-0.3
		c0,0,0,0,0,0C16.9,12.3,16.9,12.3,16.9,12.3z"
/>
	<path
  class="st0"
  d="M12,0C5.4,0,0,5.4,0,12s5.4,12,12,12s12-5.4,12-12S18.6,0,12,0z M12,22C6.5,22,2,17.5,2,12S6.5,2,12,2
		s10,4.5,10,10S17.5,22,12,22z"
/>
</g>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg version="1.1" id="Logo" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 24 24" style="enable-background:new 0 0 24 24;" xml:space="preserve">
<style type="text/css">
	.st0{fill:#D1DAE5;}
</style>
<g>
	<path class="st0" d="M16.9,12.3c0-0.1,0.1-0.2,0.1-0.3c0,0,0-0.1,0-0.1c0-0.1,0-0.2,0-0.2c0,0,0,0,0,0c0-0.1-0.1-0.2-0.2-0.3   c0,0,0-0.1,0-0.1c0,0,0,0,0,0c0,0,0,0,0,0l-3.5-3.5c-0.4-0.4-1-0.4-1.4,0s-0.4,1,0,1.4l1.8,1.8H7.5c-0.6,0-1,0.4-1,1s0.4,1,1,1h6.1   l-1.9,1.9c-0.4,0.4-0.4,1,0,1.4c0.2,0.2,0.5,0.3,0.7,0.3c0.3,0,0.5-0.1,0.7-0.3l3.6-3.6c0,0,0,0,0,0c0.1-0.1,0.2-0.2,0.2-0.3   c0,0,0,0,0,0C16.9,12.3,16.9,12.3,16.9,12.3z"/>
	<path class="st0" d="M12,0C5.4,0,0,5.4,0,12s5.4,12,12,12s12-5.4,12-12S18.6,0,12,0z M12,22C6.5,22,2,17.5,2,12S6.5,2,12,2   s10,4.5,10,10S17.5,22,12,22z"/>
</g>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgPathData":true,"sortAttributes":true,"removeUnusedSvgNamespaces":true,"renderEmbeddedSource":"builtin"}: code

```
<svg id="Logo" style="enable-background:new 0 0 24 24" version="1.1" viewBox="0 0 24 24" x="0" xml:space="preserve" xmlns="http://www.w3.org/2000/svg" y="0"><style type="text/css">.st0{fill:#d1dae5}</style><g><path class="st0" d="M16.9 12.3c0-.1.1-.2.1-.3 0 0 0-.1 0-.1 0-.1 0-.2 0-.2s0 0 0 0c0-.1-.1-.2-.2-.3 0 0 0-.1 0-.1s0 0 0 0 0 0 0 0l-3.5-3.5c-.4-.4-1-.4-1.4 0s-.4 1 0 1.4l1.8 1.8h-6.2c-.6 0-1 .4-1 1s.4 1 1 1h6.1l-1.9 1.9c-.4.4-.4 1 0 1.4.2.2.5.3.7.3.3 0 .5-.1.7-.3l3.6-3.6s0 0 0 0c.1-.1.2-.2.2-.3 0 0 0 0 0 0C16.9 12.3 16.9 12.3 16.9 12.3z"/><path class="st0" d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12-5.4-12-12-12zm0 22c-5.5 0-10-4.5-10-10s4.5-10 10-10 10 4.5 10 10-4.5 10-10 10z"/></g></svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="utf-8"?>
<!-- Generator: Adobe Illustrator 21.1.0, SVG Export Plug-In . SVG Version: 6.00 Build 0)  -->
<svg version="1.1" id="Logo" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"
	 viewBox="0 0 24 24" style="enable-background:new 0 0 24 24;" xml:space="preserve">
<style type="text/css">
	.st0{fill:#D1DAE5;}
</style>
<g>
	<path class="st0" d="M16.9,12.3c0-0.1,0.1-0.2,0.1-0.3c0,0,0-0.1,0-0.1c0-0.1,0-0.2,0-0.2c0,0,0,0,0,0c0-0.1-0.1-0.2-0.2-0.3
		c0,0,0-0.1,0-0.1c0,0,0,0,0,0c0,0,0,0,0,0l-3.5-3.5c-0.4-0.4-1-0.4-1.4,0s-0.4,1,0,1.4l1.8,1.8H7.5c-0.6,0-1,0.4-1,1s0.4,1,1,1h6.1
		l-1.9,1.9c-0.4,0.4-0.4,1,0,1.4c0.2,0.2,0.5,0.3,0.7,0.3c0.3,0,0.5-0.1,0.7-0.3l3.6-3.6c0,0,0,0,0,0c0.1-0.1,0.2-0.2,0.2-0.3
		c0,0,0,0,0,0C16.9,12.3,16.9,12.3,16.9,12.3z"/>
	<path class="st0" d="M12,0C5.4,0,0,5.4,0,12s5.4,12,12,12s12-5.4,12-12S18.6,0,12,0z M12,22C6.5,22,2,17.5,2,12S6.5,2,12,2
		s10,4.5,10,10S17.5,22,12,22z"/>
</g>
</svg>

```
