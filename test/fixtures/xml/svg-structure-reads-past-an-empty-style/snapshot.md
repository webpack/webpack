## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] open[42,50|43,48|48,49]/ text[50,52] open[52,59|53,58] text[59,60] comment[60,76|64,73|60,64]<!-- text[76,77] close[77,85|79,84] text[85,87] open[87,90|88,89] attr[96,98|100,106|99,100|106,107]" attr[108,109|111,117|110,111|117,118]" open[90,120|91,95|118,119]/ close[120,124|122,123] text[124,125] close[125,131|127,130] text[131,132] end=132
```

## parses: tree

```
Document[0,132]
  childNodes: Element[0,131] name="svg" name[1,4] content[40,125] startTag[0,40] endTag[125,131]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,50] name="style" selfClosing name[43,48] content[50,50] startTag[42,50]
    childNodes[2]: Text[50,52] value="\n\t"
    childNodes[3]: Element[52,85] name="style" name[53,58] content[59,77] startTag[52,59] endTag[77,85]
      childNodes[0]: Text[59,60] value=" "
      childNodes[1]: Comment[60,76] value=" nothing "
      childNodes[2]: Text[76,77] value=" "
    childNodes[4]: Text[85,87] value="\n\t"
    childNodes[5]: Element[87,124] name="g" name[88,89] content[90,120] startTag[87,90] endTag[120,124]
      childNodes: Element[90,120] name="path" selfClosing name[91,95] content[120,120] startTag[90,120]
        attributes[0]: Attribute[96,107] name="id" value="unused" name[96,98] value[100,106]
        attributes[1]: Attribute[108,118] name="d" value="M0 0h1" name[108,109] value[111,117]
    childNodes[6]: Text[124,125] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<style/>
	<style> <!-- nothing --> </style>
	<g><path id="unused" d="M0 0h1"/></g>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<style/>
	<style>  </style>
	<g><path id="unused" d="M0 0h1"/></g>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgIds":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style/><style>  </style><path d="M0 0h1"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<style/>
	<style> <!-- nothing --> </style>
	<g><path id="unused" d="M0 0h1"/></g>
</svg>

```
