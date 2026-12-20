## tokenizes: tokens

```
attr[5,7|9,13|8,9|13,14]" attr[15,20|22,48|21,22|48,49]" attr[50,57|59,70|58,59|70,71]" open[0,72|1,4] text[72,77] attr[84,89|91,96|90,91|96,97]" open[77,98|78,83] text[98,193] close[193,201|195,200] text[201,206] open[206,213|207,212] text[213,239] close[239,247|241,246] text[247,252] attr[258,263|265,268|264,265|268,269]" attr[270,276|278,281|277,278|281,282]" attr[283,288|290,293|289,290|293,294]" attr[295,300|302,382|301,302|382,383]" open[252,385|253,257|383,384]/ text[385,386] close[386,392|388,391] text[392,393] end=393
```

## parses: tree

```
Document[0,393]
  childNodes: Element[0,392] name="svg" name[1,4] content[72,386] startTag[0,72] endTag[386,392]
    attributes[0]: Attribute[5,14] name="id" value="test" name[5,7] value[9,13]
    attributes[1]: Attribute[15,49] name="xmlns" value="http://www.w3.org/2000/svg" name[15,20] value[22,48]
    attributes[2]: Attribute[50,71] name="viewBox" value="0 0 100 100" name[50,57] value[59,70]
    childNodes[0]: Text[72,77] value="\n    "
    childNodes[1]: Element[77,201] name="style" name[78,83] content[98,193] startTag[77,98] endTag[193,201]
      attributes: Attribute[84,97] name="media" value="print" name[84,89] value[91,96]
      childNodes: Text[98,193] value=".st0{ fill:red; padding-top: 1em; padding-right: 1em; padding-bottom: 1em; padding-left: 1em; }"
    childNodes[2]: Text[201,206] value="\n    "
    childNodes[3]: Element[206,247] name="style" name[207,212] content[213,239] startTag[206,213] endTag[239,247]
      childNodes: Text[213,239] value=".test { background: red; }"
    childNodes[4]: Text[247,252] value="\n    "
    childNodes[5]: Element[252,385] name="rect" selfClosing name[253,257] content[385,385] startTag[252,385]
      attributes[0]: Attribute[258,269] name="width" value="100" name[258,263] value[265,268]
      attributes[1]: Attribute[270,282] name="height" value="100" name[270,276] value[278,281]
      attributes[2]: Attribute[283,294] name="class" value="st0" name[283,288] value[290,293]
      attributes[3]: Attribute[295,383] name="style" value="stroke-width:3;margin-top:1em;margin-right:1em;margin-bottom:1em;margin-left:1em" name[295,300] value[302,382]
    childNodes[6]: Text[385,386] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <style media="print">.st0{ fill:red; padding-top: 1em; padding-right: 1em; padding-bottom: 1em; padding-left: 1em; }</style>
    <style>.test { background: red; }</style>
    <rect
  width="100" height="100" class="st0"
  style="stroke-width:3;margin-top:1em;margin-right:1em;margin-bottom:1em;margin-left:1em"
/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"sortAttributes":true,"renderEmbeddedSource":"builtin"}: code

```
<svg id="test" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><style media="print">.st0{fill:red;padding:1em}</style><style>.test{background:red}</style><rect class="st0" height="100" style="stroke-width:3;margin:1em" width="100"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <style media="print">.st0{ fill:red; padding-top: 1em; padding-right: 1em; padding-bottom: 1em; padding-left: 1em; }</style>
    <style>.test { background: red; }</style>
    <rect width="100" height="100" class="st0" style="stroke-width:3;margin-top:1em;margin-right:1em;margin-bottom:1em;margin-left:1em"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <style media="print">.st0{ fill:red; padding-top: 1em; padding-right: 1em; padding-bottom: 1em; padding-left: 1em; }</style>
    <style>.test { background: red; }</style>
    <rect width="100" height="100" class="st0" style="stroke-width:3;margin-top:1em;margin-right:1em;margin-bottom:1em;margin-left:1em"/>
</svg>

```
