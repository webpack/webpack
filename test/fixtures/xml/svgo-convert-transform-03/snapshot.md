## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[48,57|59,81|58,59|81,82]" open[45,84|46,47|82,83]/ text[84,89] attr[92,101|103,124|102,103|124,125]" open[89,127|90,91|125,126]/ text[127,132] attr[135,144|146,175|145,146|175,176]" open[132,178|133,134|176,177]/ text[178,183] attr[186,195|197,220|196,197|220,221]" open[183,223|184,185|221,222]/ text[223,228] attr[231,240|242,265|241,242|265,266]" open[228,268|229,230|266,267]/ text[268,273] attr[276,285|287,352|286,287|352,353]" open[273,355|274,275|353,354]/ text[355,360] attr[363,372|374,434|373,374|434,435]" open[360,437|361,362|435,436]/ text[437,438] close[438,444|440,443] text[444,445] end=445
```

## parses: tree

```
Document[0,445]
  childNodes: Element[0,444] name="svg" name[1,4] content[40,438] startTag[0,40] endTag[438,444]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,84] name="g" selfClosing name[46,47] content[84,84] startTag[45,84]
      attributes: Attribute[48,82] name="transform" value="matrix(1 0 0 1 50 100)" name[48,57] value[59,81]
    childNodes[2]: Text[84,89] value="\n    "
    childNodes[3]: Element[89,127] name="g" selfClosing name[90,91] content[127,127] startTag[89,127]
      attributes: Attribute[92,125] name="transform" value="matrix(0.5 0 0 2 0 0)" name[92,101] value[103,124]
    childNodes[4]: Text[127,132] value="\n    "
    childNodes[5]: Element[132,178] name="g" selfClosing name[133,134] content[178,178] startTag[132,178]
      attributes: Attribute[135,176] name="transform" value="matrix(.707-.707.707.707 0 0)" name[135,144] value[146,175]
    childNodes[6]: Text[178,183] value="\n    "
    childNodes[7]: Element[183,223] name="g" selfClosing name[184,185] content[223,223] startTag[183,223]
      attributes: Attribute[186,221] name="transform" value="matrix(1 0 0.466 1 0 0)" name[186,195] value[197,220]
    childNodes[8]: Text[223,228] value="\n    "
    childNodes[9]: Element[228,268] name="g" selfClosing name[229,230] content[268,268] startTag[228,268]
      attributes: Attribute[231,266] name="transform" value="matrix(1 0.466 0 1 0 0)" name[231,240] value[242,265]
    childNodes[10]: Text[268,273] value="\n    "
    childNodes[11]: Element[273,355] name="g" selfClosing name[274,275] content[355,355] startTag[273,355]
      attributes: Attribute[276,353] name="transform" value="matrix(1 0 0 1 50 90) matrix(1 0 0 1 60 20) matrix(1 0 0 1 20 40)" name[276,285] value[287,352]
    childNodes[12]: Text[355,360] value="\n    "
    childNodes[13]: Element[360,437] name="g" selfClosing name[361,362] content[437,437] startTag[360,437]
      attributes: Attribute[363,435] name="transform" value="matrix(-0.10443115234375 0 0 -0.10443115234375 182.15 61.15)" name[363,372] value[374,434]
    childNodes[14]: Text[437,438] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g transform="matrix(1 0 0 1 50 100)"/>
    <g transform="matrix(0.5 0 0 2 0 0)"/>
    <g transform="matrix(.707-.707.707.707 0 0)"/>
    <g transform="matrix(1 0 0.466 1 0 0)"/>
    <g transform="matrix(1 0.466 0 1 0 0)"/>
    <g
  transform="matrix(1 0 0 1 50 90) matrix(1 0 0 1 60 20) matrix(1 0 0 1 20 40)"
/>
    <g transform="matrix(-0.10443115234375 0 0 -0.10443115234375 182.15 61.15)"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g transform="translate(50 100)"/><g transform="scale(.5 2)"/><g transform="matrix(.707-.707.707.707 0 0)"/><g transform="matrix(1 0 .466 1 0 0)"/><g transform="matrix(1 .466 0 1 0 0)"/><g transform="translate(130 150)"/><g transform="matrix(-.10443115234375 0 0 -.10443115234375 182.15 61.15)"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g transform="matrix(1 0 0 1 50 100)"/>
    <g transform="matrix(0.5 0 0 2 0 0)"/>
    <g transform="matrix(.707-.707.707.707 0 0)"/>
    <g transform="matrix(1 0 0.466 1 0 0)"/>
    <g transform="matrix(1 0.466 0 1 0 0)"/>
    <g transform="matrix(1 0 0 1 50 90) matrix(1 0 0 1 60 20) matrix(1 0 0 1 20 40)"/>
    <g transform="matrix(-0.10443115234375 0 0 -0.10443115234375 182.15 61.15)"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g transform="matrix(1 0 0 1 50 100)"/>
    <g transform="matrix(0.5 0 0 2 0 0)"/>
    <g transform="matrix(.707-.707.707.707 0 0)"/>
    <g transform="matrix(1 0 0.466 1 0 0)"/>
    <g transform="matrix(1 0.466 0 1 0 0)"/>
    <g transform="matrix(1 0 0 1 50 90) matrix(1 0 0 1 60 20) matrix(1 0 0 1 20 40)"/>
    <g transform="matrix(-0.10443115234375 0 0 -0.10443115234375 182.15 61.15)"/>
</svg>

```
