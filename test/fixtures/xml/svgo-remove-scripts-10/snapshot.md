## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,49|51,77|50,51|77,78]" attr[79,90|92,120|91,92|120,121]" attr[122,134|136,162|135,136|162,163]" open[0,164|1,4] text[164,167] attr[182,187|189,192|188,189|192,193]" attr[194,200|202,205|201,202|205,206]" open[167,207|168,181] text[207,212] attr[226,232|234,285|233,234|285,286]" attr[287,290|292,319|291,292|319,320]" open[212,322|213,225|320,321]/ text[322,327] attr[339,345|347,380|346,347|380,381]" attr[382,387|389,393|388,389|393,394]" open[327,396|328,338|394,395]/ text[396,401] attr[415,419|421,473|420,421|473,474]" attr[475,480|482,488|481,482|488,489]" open[401,491|402,414|489,490]/ text[491,496] attr[507,521|523,531|522,523|531,532]" attr[533,538|540,550|539,540|550,551]" open[496,552|497,506] text[552,563] close[563,575|565,574] text[575,580] open[580,594|581,593] text[594,602] close[602,617|604,616] text[617,620] close[620,636|622,635] text[636,639] attr[658,663|665,668|664,665|668,669]" attr[670,676|678,681|677,678|681,682]" open[639,683|640,657] text[683,688] attr[702,712|714,732|713,714|732,733]" open[688,734|689,701] text[734,740] close[740,755|742,754] text[755,758] close[758,778|760,777] text[778,781] attr[803,809|811,822|810,811|822,823]" open[781,824|782,802] text[824,853] close[853,876|855,875] text[876,879] open[879,885|880,884] text[885,901] close[901,908|903,907] text[908,909] close[909,915|911,914] text[915,916] end=916
```

## parses: tree

```
Document[0,916]
  childNodes: Element[0,915] name="svg" name[1,4] content[164,909] startTag[0,164] endTag[909,915]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,78] name="xmlns:svg" value="http://www.w3.org/2000/svg" name[40,49] value[51,77]
    attributes[2]: Attribute[79,121] name="xmlns:xhtml" value="http://www.w3.org/1999/xhtml" name[79,90] value[92,120]
    attributes[3]: Attribute[122,163] name="xmlns:custom" value="https://example.com/custom" name[122,134] value[136,162]
    childNodes[0]: Text[164,167] value="\n  "
    childNodes[1]: Element[167,636] name="foreignObject" name[168,181] content[207,620] startTag[167,207] endTag[620,636]
      attributes[0]: Attribute[182,193] name="width" value="300" name[182,187] value[189,192]
      attributes[1]: Attribute[194,206] name="height" value="300" name[194,200] value[202,205]
      childNodes[0]: Text[207,212] value="\n    "
      childNodes[1]: Element[212,322] name="xhtml:iframe" selfClosing name[213,225] content[322,322] startTag[212,322]
        attributes[0]: Attribute[226,286] name="srcdoc" value="<script>alert(document.domain)</script>" name[226,232] value[234,285]
        attributes[1]: Attribute[287,320] name="src" value="https://example.com/content" name[287,290] value[292,319]
      childNodes[2]: Text[322,327] value="\n    "
      childNodes[3]: Element[327,396] name="xhtml:form" selfClosing name[328,338] content[396,396] startTag[327,396]
        attributes[0]: Attribute[339,381] name="action" value="javascript:alert(document.domain)" name[339,345] value[347,380]
        attributes[1]: Attribute[382,394] name="class" value="form" name[382,387] value[389,393]
      childNodes[4]: Text[396,401] value="\n    "
      childNodes[5]: Element[401,491] name="xhtml:object" selfClosing name[402,414] content[491,491] startTag[401,491]
        attributes[0]: Attribute[415,474] name="data" value="data:text/html,<script>alert(1)</script>" name[415,419] value[421,473]
        attributes[1]: Attribute[475,489] name="title" value="Object" name[475,480] value[482,488]
      childNodes[6]: Text[491,496] value="\n    "
      childNodes[7]: Element[496,575] name="xhtml:div" name[497,506] content[552,563] startTag[496,552] endTag[563,575]
        attributes[0]: Attribute[507,532] name="onbeforetoggle" value="alert(1)" name[507,521] value[523,531]
        attributes[1]: Attribute[533,551] name="style" value="color: red" name[533,538] value[540,550]
        childNodes: Text[552,563] value="Visual HTML"
      childNodes[8]: Text[575,580] value="\n    "
      childNodes[9]: Element[580,617] name="xhtml:script" name[581,593] content[594,602] startTag[580,594] endTag[602,617]
        childNodes: Text[594,602] value="alert(1)"
      childNodes[10]: Text[617,620] value="\n  "
    childNodes[2]: Text[636,639] value="\n  "
    childNodes[3]: Element[639,778] name="svg:foreignObject" name[640,657] content[683,758] startTag[639,683] endTag[758,778]
      attributes[0]: Attribute[658,669] name="width" value="300" name[658,663] value[665,668]
      attributes[1]: Attribute[670,682] name="height" value="300" name[670,676] value[678,681]
      childNodes[0]: Text[683,688] value="\n    "
      childNodes[1]: Element[688,755] name="xhtml:button" name[689,701] content[734,740] startTag[688,734] endTag[740,755]
        attributes: Attribute[702,733] name="formaction" value="vbscript:msgbox(1)" name[702,712] value[714,732]
        childNodes: Text[734,740] value="Button"
      childNodes[2]: Text[755,758] value="\n  "
    childNodes[4]: Text[778,781] value="\n  "
    childNodes[5]: Element[781,876] name="custom:foreignObject" name[782,802] content[824,853] startTag[781,824] endTag[853,876]
      attributes: Attribute[803,823] name="srcdoc" value="Custom data" name[803,809] value[811,822]
      childNodes: Text[824,853] value="Non-executable custom content"
    childNodes[6]: Text[876,879] value="\n  "
    childNodes[7]: Element[879,908] name="text" name[880,884] content[885,901] startTag[879,885] endTag[901,908]
      childNodes: Text[885,901] value="Safe SVG content"
    childNodes[8]: Text[908,909] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:svg="http://www.w3.org/2000/svg"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
  xmlns:custom="https://example.com/custom"
>
  <foreignObject width="300" height="300">
    <xhtml:iframe
  srcdoc="&lt;script&gt;alert(document.domain)&lt;/script&gt;"
  src="https://example.com/content"
/>
    <xhtml:form action="javascript:alert(document.domain)" class="form"/>
    <xhtml:object
  data="data:text/html,&lt;script&gt;alert(1)&lt;/script&gt;" title="Object"
/>
    <xhtml:div onbeforetoggle="alert(1)" style="color: red">Visual HTML</xhtml:div>
    <xhtml:script>alert(1)</xhtml:script>
  </foreignObject>
  <svg:foreignObject width="300" height="300">
    <xhtml:button formaction="vbscript:msgbox(1)">Button</xhtml:button>
  </svg:foreignObject>
  <custom:foreignObject srcdoc="Custom data">Non-executable custom content</custom:foreignObject>
  <text>Safe SVG content</text>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:svg="http://www.w3.org/2000/svg" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:custom="https://example.com/custom">
  <foreignObject width="300" height="300">
    <xhtml:iframe srcdoc="&lt;script>alert(document.domain)&lt;/script>" src="https://example.com/content"/>
    <xhtml:form action="javascript:alert(document.domain)" class="form"/>
    <xhtml:object data="data:text/html,&lt;script>alert(1)&lt;/script>" title="Object"/>
    <xhtml:div onbeforetoggle="alert(1)" style="color: red">Visual HTML</xhtml:div>
    <xhtml:script>alert(1)</xhtml:script>
  </foreignObject>
  <svg:foreignObject width="300" height="300">
    <xhtml:button formaction="vbscript:msgbox(1)">Button</xhtml:button>
  </svg:foreignObject>
  <custom:foreignObject srcdoc="Custom data">Non-executable custom content</custom:foreignObject>
  <text>Safe SVG content</text>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"sortAttributes":true,"renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:custom="https://example.com/custom" xmlns:svg="http://www.w3.org/2000/svg" xmlns:xhtml="http://www.w3.org/1999/xhtml"><foreignObject height="300" width="300">
    <xhtml:iframe srcdoc="&lt;script>alert(document.domain)&lt;/script>" src="https://example.com/content"/>
    <xhtml:form action="javascript:alert(document.domain)" class="form"/>
    <xhtml:object data="data:text/html,&lt;script>alert(1)&lt;/script>" title="Object"/>
    <xhtml:div onbeforetoggle="alert(1)" style="color:red">Visual HTML</xhtml:div>
    <xhtml:script>alert(1)</xhtml:script>
  </foreignObject><svg:foreignObject height="300" width="300">
    <xhtml:button formaction="vbscript:msgbox(1)">Button</xhtml:button>
  </svg:foreignObject><custom:foreignObject srcdoc="Custom data">Non-executable custom content</custom:foreignObject><text>Safe SVG content</text></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:svg="http://www.w3.org/2000/svg" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:custom="https://example.com/custom">
  <foreignObject width="300" height="300">
    <xhtml:iframe srcdoc="&lt;script&gt;alert(document.domain)&lt;/script&gt;" src="https://example.com/content"/>
    <xhtml:form action="javascript:alert(document.domain)" class="form"/>
    <xhtml:object data="data:text/html,&lt;script&gt;alert(1)&lt;/script&gt;" title="Object"/>
    <xhtml:div onbeforetoggle="alert(1)" style="color: red">Visual HTML</xhtml:div>
    <xhtml:script>alert(1)</xhtml:script>
  </foreignObject>
  <svg:foreignObject width="300" height="300">
    <xhtml:button formaction="vbscript:msgbox(1)">Button</xhtml:button>
  </svg:foreignObject>
  <custom:foreignObject srcdoc="Custom data">Non-executable custom content</custom:foreignObject>
  <text>Safe SVG content</text>
</svg>

```
