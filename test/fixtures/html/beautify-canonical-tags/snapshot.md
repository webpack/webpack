## tokenizes: tokens

```
attr[9,11|13,19|12,13|19,20]" attr[21,31|33,33|32,33|33,34]" attr[35,40|42,51|41,42|51,52]' open[0,53|1,8] text[53,56] attr[64,65|67,70|66,67|70,71]" attr[72,73|75,78|74,75|78,79]' open[56,80|57,63] text[80,84] close[84,93|86,92] text[93,96] attr[104,105|109,112|108,109|112,113]" attr[115,116|120,123|119,120|123,124]' open[96,126|97,103] text[126,132] close[132,141|134,140] text[141,144] attr[152,157|158,163] attr[164,168|169,174] attr[175,181|-1,-1] attr[182,191|193,199|192,193|199,200]" open[144,201|145,151] text[201,209] close[209,218|211,217] text[218,221] open[221,226|222,225] attr[229,234|236,241|235,236|241,242]" open[226,243|227,228] attr[249,250|252,253|251,252|253,254]" attr[255,256|258,259|257,258|259,260]" open[243,263|244,248|261,262]/ close[263,267|265,266] close[267,273|269,272] text[273,276] attr[283,289|-1,-1] attr[290,299|301,307|300,301|307,308]" open[276,311|277,282|309,310]/ text[311,314] attr[320,325|327,339|326,327|339,340]" open[314,341|315,319] text[341,347] close[347,354|349,353] text[354,355] close[355,365|357,364] text[365,366] end=366
```

## parses: tree

```
Document[0,366]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,365] name="section" name[1,8] content[53,355] startTag[0,53] endTag[355,365]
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
        childNodes[5]: Element[144,218] name="x-item" name[145,151] content[201,209] startTag[144,201] endTag[209,218]
          attributes[0]: Attribute[152,163] name="class" value="small" name[152,157] value[158,163]
          attributes[1]: Attribute[164,174] name="href" value="/path" name[164,168] value[169,174]
          attributes[2]: Attribute[175,181] name="hidden" name[175,181]
          attributes[3]: Attribute[182,200] name="data-note" value="quoted" name[182,191] value[193,199]
          childNodes: Text[201,209] value="unquoted"
        childNodes[6]: Text[218,221] value="\n  "
        childNodes[7]: Element[221,273] name="svg" svg name[222,225] content[226,267] startTag[221,226] endTag[267,273]
          childNodes: Element[226,267] name="g" svg name[227,228] content[243,263] startTag[226,243] endTag[263,267]
            attributes: Attribute[229,242] name="class" value="small" name[229,234] value[236,241]
            childNodes: Element[243,263] name="rect" svg name[244,248] content[263,263] startTag[243,263]
              attributes[0]: Attribute[249,254] name="x" value="1" name[249,250] value[252,253]
              attributes[1]: Attribute[255,260] name="y" value="2" name[255,256] value[258,259]
        childNodes[8]: Text[273,276] value="\n  "
        childNodes[9]: Element[276,311] name="input" selfClosing name[277,282] content[311,311] startTag[276,311]
          attributes[0]: Attribute[283,289] name="hidden" name[283,289]
          attributes[1]: Attribute[290,308] name="data-note" value="quoted" name[290,299] value[301,307]
        childNodes[10]: Text[311,314] value="\n  "
        childNodes[11]: Element[314,354] name="span" name[315,319] content[341,347] startTag[314,341] endTag[347,354]
          attributes: Attribute[320,340] name="title" value="first\nsecond" name[320,325] value[327,339]
          childNodes: Text[341,347] value="opaque"
        childNodes[12]: Text[354,355] value="\n"
      childNodes[1]: Text[365,366] value="\n"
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
  <x-item class=small href=/path hidden data-note="quoted">unquoted</x-item>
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
  <x-item class=small href=/path hidden data-note=quoted>unquoted</x-item>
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
  <x-item
    class=small
    href=/path
    hidden
    data-note="quoted"
>unquoted</x-item>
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

## prints {"mode":"copy"}: code

```
<section id="sample" data-empty="" title='a "quote"'>
  <x-item a="one" b='two'>text</x-item>
  <x-item a = "one"  b = 'two' >spaced</x-item>
  <x-item class=small href=/path hidden data-note="quoted">unquoted</x-item>
  <svg><g class="small"><rect x="1" y="2" /></g></svg>
  <input hidden data-note="quoted" />
  <span title="first
second">opaque</span>
</section>

```
