## tokenizes: tokens

```
attr[9,11|13,19|12,13|19,20]" attr[21,31|33,33|32,33|33,34]" attr[35,40|42,51|41,42|51,52]' open[0,53|1,8] text[53,56] attr[64,65|67,70|66,67|70,71]" attr[72,73|75,78|74,75|78,79]' open[56,80|57,63] text[80,84] close[84,93|86,92] text[93,96] attr[104,105|109,112|108,109|112,113]" attr[115,116|120,123|119,120|123,124]' open[96,126|97,103] text[126,132] close[132,141|134,140] text[141,144] open[144,149|145,148] attr[152,157|159,164|158,159|164,165]" open[149,166|150,151] attr[172,173|175,176|174,175|176,177]" attr[178,179|181,182|180,181|182,183]" open[166,186|167,171|184,185]/ close[186,190|188,189] close[190,196|192,195] text[196,199] attr[206,212|-1,-1] attr[213,222|224,230|223,224|230,231]" open[199,234|200,205|232,233]/ text[234,237] attr[243,248|250,262|249,250|262,263]" open[237,264|238,242] text[264,270] close[270,277|272,276] text[277,278] close[278,288|280,287] text[288,289] end=289
```

## parses: tree

```
Document[0,289]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,288] name="section" name[1,8] content[53,278] startTag[0,53] endTag[278,288]
        attributes[0]: Attribute[9,20] name="id" value="sample" name[9,11] value[13,19]
        attributes[1]: Attribute[21,34] name="data-empty" name[21,31] value[33,33]
        attributes[2]: Attribute[35,52] name="title" value="a \"quote\"" name[35,40] value[42,51]
        childNodes[0]: Text[53,56] value="\n  "
        childNodes[1]: Element[56,93] name="x-item" name[57,63] content[80,84] startTag[56,80] endTag[84,93]
          attributes[0]: Attribute[64,71] name="a" value="one" name[64,65] value[67,70]
          attributes[1]: Attribute[72,79] name="b" value="two" name[72,73] value[75,78]
          childNodes: Text[80,84] value="text"
        childNodes[2]: Text[93,96] value="\n  "
        childNodes[3]: Element[96,141] name="x-item" name[97,103] content[126,132] startTag[96,126] endTag[132,141]
          attributes[0]: Attribute[104,113] name="a" value="one" name[104,105] value[109,112]
          attributes[1]: Attribute[115,124] name="b" value="two" name[115,116] value[120,123]
          childNodes: Text[126,132] value="spaced"
        childNodes[4]: Text[141,144] value="\n  "
        childNodes[5]: Element[144,196] name="svg" svg name[145,148] content[149,190] startTag[144,149] endTag[190,196]
          childNodes: Element[149,190] name="g" svg name[150,151] content[166,186] startTag[149,166] endTag[186,190]
            attributes: Attribute[152,165] name="class" value="small" name[152,157] value[159,164]
            childNodes: Element[166,186] name="rect" svg name[167,171] content[186,186] startTag[166,186]
              attributes[0]: Attribute[172,177] name="x" value="1" name[172,173] value[175,176]
              attributes[1]: Attribute[178,183] name="y" value="2" name[178,179] value[181,182]
        childNodes[6]: Text[196,199] value="\n  "
        childNodes[7]: Element[199,234] name="input" selfClosing name[200,205] content[234,234] startTag[199,234]
          attributes[0]: Attribute[206,212] name="hidden" name[206,212]
          attributes[1]: Attribute[213,231] name="data-note" value="quoted" name[213,222] value[224,230]
        childNodes[8]: Text[234,237] value="\n  "
        childNodes[9]: Element[237,277] name="span" name[238,242] content[264,270] startTag[237,264] endTag[270,277]
          attributes: Attribute[243,263] name="title" value="first\nsecond" name[243,248] value[250,262]
          childNodes: Text[264,270] value="opaque"
        childNodes[10]: Text[277,278] value="\n"
      childNodes[1]: Text[288,289] value="\n"
```

## parses: errors

```
warning[0,53]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<section id="sample" data-empty="" title='a "quote"'>
  <x-item a="one" b='two'>text</x-item>
  <x-item a = "one" b = 'two'>spaced</x-item>
  <svg><g class="small"><rect x="1" y="2"/></g></svg>
  <input hidden data-note="quoted"/>
  <span title="first
second">opaque</span>
</section>

```

## prints {"mode":"minify"}: code

```
<section id=sample data-empty title='a "quote"'>
  <x-item a=one b=two>text</x-item>
  <x-item a=one b=two>spaced</x-item>
  <svg><g class=small><rect x=1 y=2 /></g></svg>
  <input hidden data-note=quoted>
  <span title="first
second">opaque</span>
</section>

```

## prints {"mode":"beautify","printWidth":16,"tabWidth":4}: code

```
<section
    id="sample"
    data-empty=""
    title='a "quote"'
>
  <x-item
    a="one"
    b='two'
>text</x-item>
  <x-item
    a = "one"
    b = 'two'
>spaced</x-item>
  <svg><g
    class="small"
><rect
    x="1" y="2"
/></g></svg>
  <input
    hidden
    data-note="quoted"
/>
  <span
    title="first
second"
>opaque</span>
</section>

```
