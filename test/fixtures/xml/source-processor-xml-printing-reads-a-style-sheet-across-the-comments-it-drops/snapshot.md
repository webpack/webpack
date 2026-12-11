## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,41] open[41,48|42,47] text[48,59] comment[59,71|63,68|59,63]<!-- text[71,82] comment[82,94|86,91|82,86]<!-- comment[94,123|103,120|94,103]<![CDATA[ close[123,131|125,130] text[131,132] open[132,139|133,138] text[139,150] comment[150,178|154,175|150,154]<!-- text[178,189] close[189,197|191,196] text[197,198] open[198,205|199,204] text[205,216] open[216,220|217,218|218,219]/ text[220,231] close[231,239|233,238] text[239,240] open[240,247|241,246] text[247,248] comment[248,262|252,259|248,252]<!-- text[262,263] close[263,271|265,270] text[271,272] attr[279,283|285,294|284,285|294,295]" open[272,296|273,278] text[296,307] comment[307,323|311,320|307,311]<!-- text[323,334] close[334,342|336,341] text[342,343] close[343,349|345,348] text[349,350] end=350
```

## parses: tree

```
Document[0,350]
  childNodes: Element[0,349] name="svg" name[1,4] content[40,343] startTag[0,40] endTag[343,349]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,41] value="\n"
    childNodes[1]: Element[41,131] name="style" name[42,47] content[48,123] startTag[41,48] endTag[123,131]
      childNodes[0]: Text[48,59] value="a { b : c }"
      childNodes[1]: Comment[59,71] value=" one "
      childNodes[2]: Text[71,82] value="d { e : f }"
      childNodes[3]: Comment[82,94] value=" two "
      childNodes[4]: Text[94,123] value=" g > h { i : j } "
    childNodes[2]: Text[131,132] value="\n"
    childNodes[3]: Element[132,197] name="style" name[133,138] content[139,189] startTag[132,139] endTag[189,197]
      childNodes[0]: Text[139,150] value="a { b : c }"
      childNodes[1]: Comment[150,178] value="#include virtual=\"x\" "
      childNodes[2]: Text[178,189] value="d { e : f }"
    childNodes[4]: Text[197,198] value="\n"
    childNodes[5]: Element[198,239] name="style" name[199,204] content[205,231] startTag[198,205] endTag[231,239]
      childNodes[0]: Text[205,216] value="a { b : c }"
      childNodes[1]: Element[216,220] name="g" selfClosing name[217,218] content[220,220] startTag[216,220]
      childNodes[2]: Text[220,231] value="d { e : f }"
    childNodes[6]: Text[239,240] value="\n"
    childNodes[7]: Element[240,271] name="style" name[241,246] content[247,263] startTag[240,247] endTag[263,271]
      childNodes[0]: Text[247,248] value=" "
      childNodes[1]: Comment[248,262] value=" blank "
      childNodes[2]: Text[262,263] value=" "
    childNodes[8]: Text[271,272] value="\n"
    childNodes[9]: Element[272,342] name="style" name[273,278] content[296,334] startTag[272,296] endTag[334,342]
      attributes: Attribute[279,295] name="type" value="text/less" name[279,283] value[285,294]
      childNodes[0]: Text[296,307] value="a { b : c }"
      childNodes[1]: Comment[307,323] value=" not css "
      childNodes[2]: Text[323,334] value="d { e : f }"
    childNodes[10]: Text[342,343] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<style>a { b : c }<!-- one -->d { e : f }<!-- two --><![CDATA[ g > h { i : j } ]]></style>
<style>a { b : c }<!--#include virtual="x" -->d { e : f }</style>
<style>a { b : c }<g/>d { e : f }</style>
<style> <!-- blank --> </style>
<style type="text/less">a { b : c }<!-- not css -->d { e : f }</style>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<style>a { b : c }d { e : f } g &gt; h { i : j } </style>
<style>a { b : c }<!--#include virtual="x" -->d { e : f }</style>
<style>a { b : c }<g/>d { e : f }</style>
<style>  </style>
<style type="text/less">a { b : c }d { e : f }</style>
</svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<style>a{b:c}d{e:f}g>h{i:j}</style>
<style>a { b : c }<!--#include virtual="x" -->d { e : f }</style>
<style>a { b : c }<g/>d { e : f }</style>
<style>  </style>
<style type="text/less">a { b : c }d { e : f }</style>
</svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<style>a { b : c }d { e : f } g > h { i : j } </style>
<style>a { b : c }<!--#include virtual="x" -->d { e : f }</style>
<style>a { b : c }<g/>d { e : f }</style>
<style>  </style>
<style type="text/less">a { b : c }d { e : f }</style>
</svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css/embedded-stylesheet:"a { b : c }d { e : f } g > h { i : j } "
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<style>a { b : c }<!-- one -->d { e : f }<!-- two --><![CDATA[ g > h { i : j } ]]></style>
<style>a { b : c }<!--#include virtual="x" -->d { e : f }</style>
<style>a { b : c }<g/>d { e : f }</style>
<style> <!-- blank --> </style>
<style type="text/less">a { b : c }<!-- not css -->d { e : f }</style>
</svg>

```
