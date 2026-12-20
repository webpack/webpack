## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,23|17,22] text[23,47] close[47,55|49,54] text[55,56] comment[56,212|60,209|56,60]<!-- text[212,213] open[213,219|214,218] open[219,223|220,222] text[223,224] close[224,229|226,228] attr[245,253|255,269|254,255|269,270]" open[229,271|230,244] open[271,276|272,275] text[276,301] close[301,307|303,306] close[307,324|309,323] close[324,331|326,330] text[331,332] open[332,339|333,338] attr[346,350|352,363|351,352|363,364]" open[339,365|340,345] open[365,369|366,368] open[369,373|370,372] text[373,410] close[410,418|412,417] text[418,419] attr[422,426|428,430|427,428|430,431]" open[419,432|420,421] open[432,437|433,436] attr[447,461|463,472|462,463|472,473]" open[437,474|438,446] open[474,480|475,479] close[480,487|482,486] close[487,498|489,497] close[498,502|500,501] text[502,503] end=503
```

## parses: tree

```
Document[0,503]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[16,55] name="title" name[17,22] content[23,47] startTag[16,23] endTag[47,55]
        childNodes: Text[23,47] value="decoded attribute values"
      childNodes[1]: Text[55,56] value="\n"
      childNodes[2]: Comment[56,212] value=" Each value below decides how the tree is built, and is matched after the\n     tokenizer resolves it: the literal spelling must build the same tree. "
      childNodes[3]: Text[212,213] value="\n"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[213,331] name="math" mathml name[214,218] content[219,324] startTag[213,219] endTag[324,331]
        childNodes[0]: Element[219,229] name="mi" mathml name[220,222] content[223,224] startTag[219,223] endTag[224,229]
          childNodes: Text[223,224] value="x"
        childNodes[1]: Element[229,324] name="annotation-xml" mathml name[230,244] content[271,307] startTag[229,271] endTag[307,324]
          attributes: Attribute[245,270] name="encoding" value="text/html" name[245,253] value[255,269]
          childNodes: Element[271,307] name="div" name[272,275] content[276,301] startTag[271,276] endTag[301,307]
            childNodes: Text[276,301] value="an HTML integration point"
      childNodes[1]: Text[331,332] value="\n"
      childNodes[2]: Element[332,418] name="table" name[333,338] content[339,410] startTag[332,339] endTag[410,418]
        childNodes[0]: Element[339,365] name="input" selfClosing name[340,345] content[365,365] startTag[339,365]
          attributes: Attribute[346,364] name="type" value="hidden" name[346,350] value[352,363]
        childNodes[1]: Element[365,418] name="tbody" name[366,368] content[369,418]
          childNodes: Element[365,418] name="tr" name[366,368] content[369,418] startTag[365,369]
            childNodes: Element[369,418] name="td" name[370,372] content[373,418] startTag[369,373]
              childNodes: Text[373,410] value="a hidden input is not foster parented"
      childNodes[3]: Text[418,419] value="\n"
      childNodes[4]: Element[419,432] name="a" name[420,421] content[432,432] startTag[419,432]
        attributes: Attribute[422,431] name="href" value="#x" name[422,426] value[428,430]
      childNodes[5]: Element[432,503] name="div" name[433,436] content[437,503] startTag[432,437]
        childNodes[0]: Element[437,498] name="template" name[438,446] content[474,487] startTag[437,474] endTag[487,498]
          content: DocumentFragment[0,0]
            childNodes: Element[474,487] name="slot" name[475,479] content[480,480] startTag[474,480] endTag[480,487]
          attributes: Attribute[447,473] name="shadowrootmode" value="open" name[447,461] value[463,472]
        childNodes[1]: Element[0,502] name="a"
          attributes: Attribute[-1,-1] name="href" value="#x"
        childNodes[2]: Text[502,503] value="\n"
```

## parses: errors

```
warning[339,365]:unexpected-hidden-input-in-table warning[498,502]:adoption-agency-1.3 warning[503,503]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!doctype html><title>decoded attribute values</title>
<!-- Each value below decides how the tree is built, and is matched after the
     tokenizer resolves it: the literal spelling must build the same tree. -->
<math
  ><mi>x</mi
  ><annotation-xml encoding="&#x74;ext/html"
    ><div>an HTML integration point</div></annotation-xml
  ></math
>
<table
  ><input type="&#x68;idden" /><tr
    ><td>a hidden input is not foster parented</td></tr
  ></table
>
<a href="#x"></a><div
  ><template shadowrootmode="&#x6f;pen"><slot></slot></template
  ><a href="#x"></a>
</div
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><title>decoded attribute values</title><math><mi>x</mi><annotation-xml encoding=text/html><div>an HTML integration point</div></annotation-xml></math>
<table><input type=hidden><tr><td>a hidden input is not foster parented</table>
<a href=#x></a><div><template shadowrootmode=open><slot></slot></template><a href=#x></a>
</div>
```

## prints {"mode":"copy"}: code

```
<!doctype html>
<title>decoded attribute values</title>
<!-- Each value below decides how the tree is built, and is matched after the
     tokenizer resolves it: the literal spelling must build the same tree. -->
<math><mi>x</mi><annotation-xml encoding="&#x74;ext/html"><div>an HTML integration point</div></annotation-xml></math>
<table><input type="&#x68;idden"><tr><td>a hidden input is not foster parented</table>
<a href="#x"><div><template shadowrootmode="&#x6f;pen"><slot></slot></template></a>

```
