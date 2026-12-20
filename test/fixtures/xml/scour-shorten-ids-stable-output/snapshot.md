## tokenizes: tokens

```
comment[0,38|2,36|0,2]<? text[38,39] attr[44,49|51,77|50,51|77,78]" attr[79,90|92,120|91,92|120,121]" open[39,122|40,43] text[122,124] open[124,130|125,129] text[130,133] attr[139,141|143,144|142,143|144,145]" attr[146,151|153,155|152,153|155,156]" attr[157,163|165,167|164,165|167,168]" attr[169,173|175,178|174,175|178,179]" open[133,181|134,138|179,180]/ text[181,184] attr[190,192|194,201|193,194|201,202]" attr[203,208|210,212|209,210|212,213]" attr[214,220|222,224|221,222|224,225]" attr[226,230|232,236|231,232|236,237]" open[184,239|185,189|237,238]/ text[239,241] close[241,248|243,247] text[248,250] attr[255,265|267,269|266,267|269,270]" open[250,272|251,254|270,271]/ text[272,274] attr[279,289|291,299|290,291|299,300]" open[274,302|275,278|300,301]/ text[302,304] attr[309,319|321,329|320,321|329,330]" open[304,332|305,308|330,331]/ text[332,333] close[333,339|335,338] text[339,341] end=341
```

## parses: tree

```
Document[0,341]
  childNodes[0]: ProcessingInstruction[0,38] name="xml" value="version=\"1.0\" encoding=\"UTF-8\""
  childNodes[1]: Element[39,339] name="svg" name[40,43] content[122,333] startTag[39,122] endTag[333,339]
    attributes[0]: Attribute[44,78] name="xmlns" value="http://www.w3.org/2000/svg" name[44,49] value[51,77]
    attributes[1]: Attribute[79,121] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[79,90] value[92,120]
    childNodes[0]: Text[122,124] value="\n "
    childNodes[1]: Element[124,248] name="defs" name[125,129] content[130,241] startTag[124,130] endTag[241,248]
      childNodes[0]: Text[130,133] value="\n  "
      childNodes[1]: Element[133,181] name="rect" selfClosing name[134,138] content[181,181] startTag[133,181]
        attributes[0]: Attribute[139,145] name="id" value="a" name[139,141] value[143,144]
        attributes[1]: Attribute[146,156] name="width" value="80" name[146,151] value[153,155]
        attributes[2]: Attribute[157,168] name="height" value="50" name[157,163] value[165,167]
        attributes[3]: Attribute[169,179] name="fill" value="red" name[169,173] value[175,178]
      childNodes[2]: Text[181,184] value="\n  "
      childNodes[3]: Element[184,239] name="rect" selfClosing name[185,189] content[239,239] startTag[184,239]
        attributes[0]: Attribute[190,202] name="id" value="long_id" name[190,192] value[194,201]
        attributes[1]: Attribute[203,213] name="width" value="80" name[203,208] value[210,212]
        attributes[2]: Attribute[214,225] name="height" value="50" name[214,220] value[222,224]
        attributes[3]: Attribute[226,237] name="fill" value="blue" name[226,230] value[232,236]
      childNodes[4]: Text[239,241] value="\n "
    childNodes[2]: Text[248,250] value="\n "
    childNodes[3]: Element[250,272] name="use" selfClosing name[251,254] content[272,272] startTag[250,272]
      attributes: Attribute[255,270] name="xlink:href" value="#a" name[255,265] value[267,269]
    childNodes[4]: Text[272,274] value="\n "
    childNodes[5]: Element[274,302] name="use" selfClosing name[275,278] content[302,302] startTag[274,302]
      attributes: Attribute[279,300] name="xlink:href" value="#long_id" name[279,289] value[291,299]
    childNodes[6]: Text[302,304] value="\n "
    childNodes[7]: Element[304,332] name="use" selfClosing name[305,308] content[332,332] startTag[304,332]
      attributes: Attribute[309,330] name="xlink:href" value="#long_id" name[309,319] value[321,329]
    childNodes[8]: Text[332,333] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8"?><svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
>
 <defs>
  <rect id="a" width="80" height="50" fill="red"/>
  <rect id="long_id" width="80" height="50" fill="blue"/>
 </defs>
 <use xlink:href="#a"/>
 <use xlink:href="#long_id"/>
 <use xlink:href="#long_id"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
 <defs>
  <rect id="a" width="80" height="50" fill="red"/>
  <rect id="long_id" width="80" height="50" fill="blue"/>
 </defs>
 <use xlink:href="#a"/>
 <use xlink:href="#long_id"/>
 <use xlink:href="#long_id"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><defs><path d="M0 0H80V50H0z" fill="red" id="a"/><path d="M0 0H80V50H0z" fill="blue" id="long_id"/></defs><use xlink:href="#a"/><use xlink:href="#long_id"/><use xlink:href="#long_id"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
 <defs>
  <rect id="a" width="80" height="50" fill="red"/>
  <rect id="long_id" width="80" height="50" fill="blue"/>
 </defs>
 <use xlink:href="#a"/>
 <use xlink:href="#long_id"/>
 <use xlink:href="#long_id"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
 <defs>
  <rect id="a" width="80" height="50" fill="red"/>
  <rect id="long_id" width="80" height="50" fill="blue"/>
 </defs>
 <use xlink:href="#a"/>
 <use xlink:href="#long_id"/>
 <use xlink:href="#long_id"/>
</svg>


```
