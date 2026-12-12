## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,49|51,79|50,51|79,80]" attr[81,92|94,103|93,94|103,104]" open[0,105|1,4] attr[111,113|115,119|114,115|119,120]" attr[121,122|124,130|123,124|130,131]" open[105,133|106,110|131,132]/ attr[138,146|148,153|147,148|153,154]" open[133,156|134,137|154,155]/ attr[161,165|167,177|166,167|177,178]" open[156,180|157,160|178,179]/ attr[183,191|193,199|192,193|199,200]" attr[201,209|211,214|210,211|214,215]" attr[216,224|226,232|225,226|232,233]" open[180,234|181,182] attr[240,245|247,248|246,247|248,249]" attr[250,256|258,259|257,258|259,260]" open[234,262|235,239|260,261]/ close[262,266|264,265] attr[271,281|283,288|282,283|288,289]" open[266,291|267,270|289,290]/ close[291,297|293,296] text[297,298] end=298
```

## parses: tree

```
Document[0,298]
  childNodes: Element[0,297] name="svg" name[1,4] content[105,291] startTag[0,105] endTag[291,297]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,80] name="xmlns:uwu" value="http://www.w3.org/1999/xlink" name[40,49] value[51,79]
    attributes[2]: Attribute[81,104] name="xmlns:other" value="urn:other" name[81,92] value[94,103]
    childNodes[0]: Element[105,133] name="path" selfClosing name[106,110] content[133,133] startTag[105,133]
      attributes[0]: Attribute[111,120] name="id" value="long" name[111,113] value[115,119]
      attributes[1]: Attribute[121,131] name="d" value="M1 1h1" name[121,122] value[124,130]
    childNodes[1]: Element[133,156] name="use" selfClosing name[134,137] content[156,156] startTag[133,156]
      attributes: Attribute[138,154] name="uwu:href" value="#long" name[138,146] value[148,153]
    childNodes[2]: Element[156,180] name="use" selfClosing name[157,160] content[180,180] startTag[156,180]
      attributes: Attribute[161,178] name="href" value="o.svg#long" name[161,165] value[167,177]
    childNodes[3]: Element[180,266] name="a" name[181,182] content[234,262] startTag[180,234] endTag[262,266]
      attributes[0]: Attribute[183,200] name="uwu:href" value="a.html" name[183,191] value[193,199]
      attributes[1]: Attribute[201,215] name="uwu:show" value="new" name[201,209] value[211,214]
      attributes[2]: Attribute[216,233] name="uwu:type" value="simple" name[216,224] value[226,232]
      childNodes: Element[234,262] name="rect" selfClosing name[235,239] content[262,262] startTag[234,262]
        attributes[0]: Attribute[240,249] name="width" value="1" name[240,245] value[247,248]
        attributes[1]: Attribute[250,260] name="height" value="1" name[250,256] value[258,259]
    childNodes[4]: Element[266,291] name="use" selfClosing name[267,270] content[291,291] startTag[266,291]
      attributes: Attribute[271,289] name="other:href" value="#long" name[271,281] value[283,288]
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:uwu="http://www.w3.org/1999/xlink"
  xmlns:other="urn:other"
><path id="long" d="M1 1h1"/><use uwu:href="#long"/><use href="o.svg#long"/><a uwu:href="a.html" uwu:show="new" uwu:type="simple"><rect width="1" height="1"/></a><use other:href="#long"/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgIds":true,"removeSvgXlink":true,"removeUnusedSvgNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:other="urn:other"><path id="long" d="M1 1h1"/><use href="#long"/><use href="o.svg#long"/><a href="a.html" target="_blank"><rect width="1" height="1"/></a><use other:href="#long"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:uwu="http://www.w3.org/1999/xlink" xmlns:other="urn:other"><path id="long" d="M1 1h1"/><use uwu:href="#long"/><use href="o.svg#long"/><a uwu:href="a.html" uwu:show="new" uwu:type="simple"><rect width="1" height="1"/></a><use other:href="#long"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:uwu="http://www.w3.org/1999/xlink" xmlns:other="urn:other"><path id="long" d="M1 1h1"/><use uwu:href="#long"/><use href="o.svg#long"/><a uwu:href="a.html" uwu:show="new" uwu:type="simple"><rect width="1" height="1"/></a><use other:href="#long"/></svg>

```
