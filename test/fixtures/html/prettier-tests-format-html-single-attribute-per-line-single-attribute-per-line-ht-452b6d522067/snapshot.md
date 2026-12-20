## tokenizes: tokens

```
attr[5,11|13,14|12,13|14,15]" open[0,16|1,4] text[16,76] close[76,82|78,81] text[82,84] attr[89,95|97,98|96,97|98,99]" attr[100,106|108,109|107,108|109,110]" attr[111,117|119,120|118,119|120,121]" open[84,122|85,88] text[122,182] close[182,188|184,187] text[188,190] attr[195,201|203,229|202,203|229,230]" attr[231,237|239,265|238,239|265,266]" attr[267,273|275,301|274,275|301,302]" open[190,303|191,194] text[303,363] close[363,369|365,368] text[369,371] attr[376,397|399,400|398,399|400,401]" attr[402,423|425,426|424,425|426,427]" attr[428,449|451,452|450,451|452,453]" open[371,454|372,375] text[454,514] close[514,520|516,519] text[520,522] attr[527,530|532,547|531,532|547,548]" open[522,551|523,526|549,550]/ text[551,553] attr[558,561|563,578|562,563|578,579]" attr[580,583|585,588|584,585|588,589]" open[553,592|554,557|590,591]/ text[592,594] attr[599,602|604,619|603,604|619,620]" attr[621,624|626,682|625,626|682,683]" open[594,686|595,598|684,685]/ text[686,687] end=687
```

## parses: tree

```
Document[0,687]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,82] name="div" name[1,4] content[16,76] startTag[0,16] endTag[76,82]
        attributes: Attribute[5,15] name="data-a" value="1" name[5,11] value[13,14]
        childNodes: Text[16,76] value="\n  Lorem ipsum dolor sit amet, consectetur adipiscing elit.\n"
      childNodes[1]: Text[82,84] value="\n\n"
      childNodes[2]: Element[84,188] name="div" name[85,88] content[122,182] startTag[84,122] endTag[182,188]
        attributes[0]: Attribute[89,99] name="data-a" value="1" name[89,95] value[97,98]
        attributes[1]: Attribute[100,110] name="data-b" value="2" name[100,106] value[108,109]
        attributes[2]: Attribute[111,121] name="data-c" value="3" name[111,117] value[119,120]
        childNodes: Text[122,182] value="\n  Lorem ipsum dolor sit amet, consectetur adipiscing elit.\n"
      childNodes[3]: Text[188,190] value="\n\n"
      childNodes[4]: Element[190,369] name="div" name[191,194] content[303,363] startTag[190,303] endTag[363,369]
        attributes[0]: Attribute[195,230] name="data-a" value="Lorem ipsum dolor sit amet" name[195,201] value[203,229]
        attributes[1]: Attribute[231,266] name="data-b" value="Lorem ipsum dolor sit amet" name[231,237] value[239,265]
        attributes[2]: Attribute[267,302] name="data-c" value="Lorem ipsum dolor sit amet" name[267,273] value[275,301]
        childNodes: Text[303,363] value="\n  Lorem ipsum dolor sit amet, consectetur adipiscing elit.\n"
      childNodes[5]: Text[369,371] value="\n\n"
      childNodes[6]: Element[371,520] name="div" name[372,375] content[454,514] startTag[371,454] endTag[514,520]
        attributes[0]: Attribute[376,401] name="data-long-attribute-a" value="1" name[376,397] value[399,400]
        attributes[1]: Attribute[402,427] name="data-long-attribute-b" value="2" name[402,423] value[425,426]
        attributes[2]: Attribute[428,453] name="data-long-attribute-c" value="3" name[428,449] value[451,452]
        childNodes: Text[454,514] value="\n  Lorem ipsum dolor sit amet, consectetur adipiscing elit.\n"
      childNodes[7]: Text[520,522] value="\n\n"
      childNodes[8]: Element[522,551] name="img" selfClosing name[523,526] content[551,551] startTag[522,551]
        attributes: Attribute[527,548] name="src" value="/images/foo.png" name[527,530] value[532,547]
      childNodes[9]: Text[551,553] value="\n\n"
      childNodes[10]: Element[553,592] name="img" selfClosing name[554,557] content[592,592] startTag[553,592]
        attributes[0]: Attribute[558,579] name="src" value="/images/foo.png" name[558,561] value[563,578]
        attributes[1]: Attribute[580,589] name="alt" value="bar" name[580,583] value[585,588]
      childNodes[11]: Text[592,594] value="\n\n"
      childNodes[12]: Element[594,686] name="img" selfClosing name[595,598] content[686,686] startTag[594,686]
        attributes[0]: Attribute[599,620] name="src" value="/images/foo.png" name[599,602] value[604,619]
        attributes[1]: Attribute[621,683] name="alt" value="Lorem ipsum dolor sit amet, consectetur adipiscing elit." name[621,624] value[626,682]
      childNodes[13]: Text[686,687] value="\n"
```

## parses: errors

```
warning[0,16]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div data-a="1">
  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
</div>

<div data-a="1" data-b="2" data-c="3">
  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
</div>

<div
  data-a="Lorem ipsum dolor sit amet"
  data-b="Lorem ipsum dolor sit amet"
  data-c="Lorem ipsum dolor sit amet"
>
  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
</div>

<div
  data-long-attribute-a="1"
  data-long-attribute-b="2"
  data-long-attribute-c="3"
>
  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
</div>

<img src="/images/foo.png" />

<img src="/images/foo.png" alt="bar" />

<img
  src="/images/foo.png"
  alt="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
/>

```

## prints {"mode":"minify"}: code

```
<div data-a=1>
  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
</div>

<div data-a=1 data-b=2 data-c=3>
  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
</div>

<div data-a="Lorem ipsum dolor sit amet" data-b="Lorem ipsum dolor sit amet" data-c="Lorem ipsum dolor sit amet">
  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
</div>

<div data-long-attribute-a=1 data-long-attribute-b=2 data-long-attribute-c=3>
  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
</div>

<img src=/images/foo.png>

<img src=/images/foo.png alt=bar>

<img src=/images/foo.png alt="Lorem ipsum dolor sit amet, consectetur adipiscing elit.">

```

## prints {"mode":"copy"}: code

```
<div data-a="1">
  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
</div>

<div data-a="1" data-b="2" data-c="3">
  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
</div>

<div data-a="Lorem ipsum dolor sit amet" data-b="Lorem ipsum dolor sit amet" data-c="Lorem ipsum dolor sit amet">
  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
</div>

<div data-long-attribute-a="1" data-long-attribute-b="2" data-long-attribute-c="3">
  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
</div>

<img src="/images/foo.png" />

<img src="/images/foo.png" alt="bar" />

<img src="/images/foo.png" alt="Lorem ipsum dolor sit amet, consectetur adipiscing elit." />

```
