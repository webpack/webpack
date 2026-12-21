## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] text[22,23] open[23,29|24,28] text[29,31] open[31,36|32,35] warning[36,45]:cdata-in-html-content comment[36,51|38,50|36,38]<! close[51,57|53,56] text[57,59] open[59,64|60,63] warning[64,73]:cdata-in-html-content comment[64,78|66,77|64,66]<! close[78,84|80,83] text[84,86] open[86,91|87,90] warning[91,100]:cdata-in-html-content comment[91,107|93,106|91,93]<! close[107,113|109,112] text[113,115] open[115,120|116,119] open[120,129|121,127|127,128]/ close[129,133|131,132] text[133,142] open[142,147|143,146] open[147,152|148,151] open[152,155|153,154] close[155,162|157,161] text[162,175] close[175,181|177,180] close[181,187|183,186] text[187,189] open[189,194|190,193] warning[194,203]:cdata-in-html-content comment[194,216|196,216|194,196]<! end=216
```

## parses: tree

```
Document[0,216]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,216] name="html" name[17,21] content[22,216] startTag[16,22]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[23,216] name="body" name[24,28] content[29,216] startTag[23,29]
      childNodes[0]: Text[29,31] value="\n\t"
      childNodes[1]: Element[31,57] name="svg" svg name[32,35] content[36,51] startTag[31,36] endTag[51,57]
        childNodes: Text[36,51] value="a]b"
      childNodes[2]: Text[57,59] value="\n\t"
      childNodes[3]: Element[59,84] name="svg" svg name[60,63] content[64,78] startTag[59,64] endTag[78,84]
        childNodes: Text[64,78] value="c]"
      childNodes[4]: Text[84,86] value="\n\t"
      childNodes[5]: Element[86,113] name="svg" svg name[87,90] content[91,107] startTag[86,91] endTag[107,113]
        childNodes: Text[91,107] value="d]]e"
      childNodes[6]: Text[113,115] value="\n\t"
      childNodes[7]: Element[115,129] name="svg" svg name[116,119] content[120,129] startTag[115,120]
        childNodes: Element[120,129] name="circle" svg selfClosing name[121,127] content[129,129] startTag[120,129]
      childNodes[8]: Element[129,133] name="p" name[130,132] content[133,129] endTag[129,133]
      childNodes[9]: Text[133,142] value="after-p\n\t"
      childNodes[10]: Element[142,187] name="div" name[143,146] content[147,181] startTag[142,147] endTag[181,187]
        childNodes: Element[147,181] name="svg" svg name[148,151] content[152,175] startTag[147,152] endTag[175,181]
          childNodes: Element[152,175] name="g" svg name[153,154] content[155,175] startTag[152,155]
            childNodes: Text[162,175] value="after-end-tag"
      childNodes[11]: Text[187,189] value="\n\t"
      childNodes[12]: Element[189,216] name="svg" svg name[190,193] content[194,216] startTag[189,194]
        childNodes: Text[194,216] value="unterminated\n"
```

## parses: errors

```
warning[129,133]:unexpected-html-element-in-foreign-content warning[129,133]:unexpected-end-tag warning[155,162]:unexpected-end-tag warning[155,162]:unexpected-end-tag warning[175,181]:unexpected-end-tag error[216,216]:eof-in-cdata warning[216,216]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html><body>
	<svg>a]b</svg>
	<svg>c]</svg>
	<svg>d]]e</svg>
	<svg><circle /></svg><p></p>after-p
	<div><svg><g>after-end-tag</g></svg></div>
	<svg>unterminated
</svg></body></html>
```

## prints {"mode":"minify"}: code

```
<!doctype html><body>
	<svg>a]b</svg>
	<svg>c]</svg>
	<svg>d]]e</svg>
	<svg><circle/></svg><p></p>after-p
	<div><svg><g>after-end-tag</g></svg></div>
	<svg>unterminated
</svg></body>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<html>
<body>
	<svg><![CDATA[a]b]]></svg>
	<svg><![CDATA[c]]]></svg>
	<svg><![CDATA[d]]e]]></svg>
	<svg><circle/></p>after-p
	<div><svg><g></span>after-end-tag</svg></div>
	<svg><![CDATA[unterminated

```
