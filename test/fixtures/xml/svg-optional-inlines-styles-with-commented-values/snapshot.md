## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,47|41,46] text[47,110] close[110,118|112,117] attr[124,129|131,132|130,131|132,133]" open[118,135|119,123|133,134]/ close[135,141|137,140] text[141,142] end=142
```

## parses: tree

```
Document[0,142]
  childNodes: Element[0,141] name="svg" name[1,4] content[40,135] startTag[0,40] endTag[135,141]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,118] name="style" name[41,46] content[47,110] startTag[40,47] endTag[110,118]
      childNodes: Text[47,110] value=".a{fill:red /* a */ url(#p);stroke:a/**/b;marker:a /**/ /**/ b}"
    childNodes[1]: Element[118,135] name="rect" selfClosing name[119,123] content[135,135] startTag[118,135]
      attributes: Attribute[124,133] name="class" value="a" name[124,129] value[131,132]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.a{fill:red /* a */ url(#p);stroke:a/**/b;marker:a /**/ /**/ b}</style><rect class="a"/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect style="fill:red url(#p);stroke:a b;marker:a b"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.a{fill:red /* a */ url(#p);stroke:a/**/b;marker:a /**/ /**/ b}</style><rect class="a"/></svg>

```
