## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[45,50|52,164|51,52|164,165]" open[42,167|43,44|165,166]/ text[167,169] attr[175,180|182,232|181,182|232,233]" open[169,235|170,174|233,234]/ text[235,237] attr[243,248|250,285|249,250|285,286]" open[237,288|238,242|286,287]/ text[288,290] attr[296,301|303,337|302,303|337,338]" open[290,340|291,295|338,339]/ text[340,342] attr[348,349|351,357|350,351|357,358]" attr[359,363|365,369|364,365|369,370]" attr[371,376|378,398|377,378|398,399]" open[342,401|343,347|399,400]/ text[401,403] attr[409,410|412,418|411,412|418,419]" attr[420,424|426,430|425,426|430,431]" attr[432,437|439,462|438,439|462,463]" open[403,465|404,408|463,464]/ text[465,467] attr[473,478|480,481|479,480|481,482]" attr[483,489|491,492|490,491|492,493]" attr[494,498|500,503|499,500|503,504]" attr[505,510|512,535|511,512|535,536]" open[467,538|468,472|536,537]/ text[538,540] attr[543,548|550,568|549,550|568,569]" open[540,571|541,542|569,570]/ text[571,572] close[572,578|574,577] text[578,579] end=579
```

## parses: tree

```
Document[0,579]
  childNodes: Element[0,578] name="svg" name[1,4] content[40,572] startTag[0,40] endTag[572,578]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,167] name="g" selfClosing name[43,44] content[167,167] startTag[42,167]
      attributes: Attribute[45,165] name="style" value="    fill:#000; c\\olor: #fff; /**/illegal-'declaration/*'; -webkit-blah: 123  ; -webkit-trolo: 'lolo'; illegal2*/" name[45,50] value[52,164]
    childNodes[2]: Text[167,169] value="\n\t"
    childNodes[3]: Element[169,235] name="rect" selfClosing name[170,174] content[235,235] startTag[169,235]
      attributes: Attribute[175,233] name="style" value="fill:blue;fill:red!important;fill:green;stroke:red" name[175,180] value[182,232]
    childNodes[4]: Text[235,237] value="\n\t"
    childNodes[5]: Element[237,288] name="rect" selfClosing name[238,242] content[288,288] startTag[237,288]
      attributes: Attribute[243,286] name="style" value="font:1px serif;font-size:2px;-x-y:1" name[243,248] value[250,285]
    childNodes[6]: Text[288,290] value="\n\t"
    childNodes[7]: Element[290,340] name="rect" selfClosing name[291,295] content[340,340] startTag[290,340]
      attributes: Attribute[296,338] name="style" value="fill:red/* a;b */;stroke:blue;-x:1" name[296,301] value[303,337]
    childNodes[8]: Text[340,342] value="\n\t"
    childNodes[9]: Element[342,401] name="path" selfClosing name[343,347] content[401,401] startTag[342,401]
      attributes[0]: Attribute[348,358] name="d" value="M0 0h1" name[348,349] value[351,357]
      attributes[1]: Attribute[359,370] name="fill" value="blue" name[359,363] value[365,369]
      attributes[2]: Attribute[371,399] name="style" value="all:initial;fill:red" name[371,376] value[378,398]
    childNodes[10]: Text[401,403] value="\n\t"
    childNodes[11]: Element[403,465] name="path" selfClosing name[404,408] content[465,465] startTag[403,465]
      attributes[0]: Attribute[409,419] name="d" value="M0 0h2" name[409,410] value[412,418]
      attributes[1]: Attribute[420,431] name="fill" value="blue" name[420,424] value[426,430]
      attributes[2]: Attribute[432,463] name="style" value="\\61 ll:initial;fill:red" name[432,437] value[439,462]
    childNodes[12]: Text[465,467] value="\n\t"
    childNodes[13]: Element[467,538] name="rect" selfClosing name[468,472] content[538,538] startTag[467,538]
      attributes[0]: Attribute[473,482] name="width" value="1" name[473,478] value[480,481]
      attributes[1]: Attribute[483,493] name="height" value="1" name[483,489] value[491,492]
      attributes[2]: Attribute[494,504] name="fill" value="red" name[494,498] value[500,503]
      attributes[3]: Attribute[505,536] name="style" value="FILL:red;fill:blue;-x:1" name[505,510] value[512,535]
    childNodes[14]: Text[538,540] value="\n\t"
    childNodes[15]: Element[540,571] name="g" selfClosing name[541,542] content[571,571] startTag[540,571]
      attributes: Attribute[543,569] name="style" value="\\110000:0;fill:red" name[543,548] value[550,568]
    childNodes[16]: Text[571,572] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<g
  style="    fill:#000; c\olor: #fff; /**/illegal-'declaration/*'; -webkit-blah: 123  ; -webkit-trolo: 'lolo'; illegal2*/"
/>
	<rect style="fill:blue;fill:red!important;fill:green;stroke:red"/>
	<rect style="font:1px serif;font-size:2px;-x-y:1"/>
	<rect style="fill:red/* a;b */;stroke:blue;-x:1"/>
	<path d="M0 0h1" fill="blue" style="all:initial;fill:red"/>
	<path d="M0 0h2" fill="blue" style="\61 ll:initial;fill:red"/>
	<rect width="1" height="1" fill="red" style="FILL:red;fill:blue;-x:1"/>
	<g style="\110000:0;fill:red"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g color="#fff" style="-webkit-blah:123;-webkit-trolo:'lolo'"/><rect fill="red" stroke="red"/><rect style="font:1px serif;font-size:2px;-x-y:1"/><rect style="fill:red/* a;b */;stroke:blue;-x:1"/><path d="M0 0h1" fill="blue" style="all:initial;fill:red"/><path d="M0 0h2" fill="blue" style="\61 ll:initial;fill:red"/><rect width="1" height="1" fill="red" style="FILL:red;fill:blue;-x:1"/><g style="\110000:0;fill:red"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<g style="    fill:#000; c\olor: #fff; /**/illegal-'declaration/*'; -webkit-blah: 123  ; -webkit-trolo: 'lolo'; illegal2*/"/>
	<rect style="fill:blue;fill:red!important;fill:green;stroke:red"/>
	<rect style="font:1px serif;font-size:2px;-x-y:1"/>
	<rect style="fill:red/* a;b */;stroke:blue;-x:1"/>
	<path d="M0 0h1" fill="blue" style="all:initial;fill:red"/>
	<path d="M0 0h2" fill="blue" style="\61 ll:initial;fill:red"/>
	<rect width="1" height="1" fill="red" style="FILL:red;fill:blue;-x:1"/>
	<g style="\110000:0;fill:red"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<g style="    fill:#000; c\olor: #fff; /**/illegal-'declaration/*'; -webkit-blah: 123  ; -webkit-trolo: 'lolo'; illegal2*/"/>
	<rect style="fill:blue;fill:red!important;fill:green;stroke:red"/>
	<rect style="font:1px serif;font-size:2px;-x-y:1"/>
	<rect style="fill:red/* a;b */;stroke:blue;-x:1"/>
	<path d="M0 0h1" fill="blue" style="all:initial;fill:red"/>
	<path d="M0 0h2" fill="blue" style="\61 ll:initial;fill:red"/>
	<rect width="1" height="1" fill="red" style="FILL:red;fill:blue;-x:1"/>
	<g style="\110000:0;fill:red"/>
</svg>

```
