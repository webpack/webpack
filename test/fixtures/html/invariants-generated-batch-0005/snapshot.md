## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] open[22,28|23,27] attr[34,41|43,48|42,43|48,49]" open[28,50|29,33] open[50,57|51,56] text[57,59] close[59,67|61,66] close[67,74|69,73] open[74,80|75,79] attr[86,88|90,92|89,90|92,93]" open[80,94|81,85] attr[97,103|105,106|104,105|106,107]" open[94,108|95,96] text[108,117] close[117,121|119,120] open[121,125|122,124] open[125,129|126,128] text[129,130] close[130,135|132,134] open[135,139|136,138] text[139,140] close[140,145|142,144] close[145,150|147,149] close[150,157|152,156] close[157,164|159,163] close[164,171|166,170] text[171,172] end=172
```

## parses: tree

```
Document[0,172]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,172] name="html" name[17,21] content[22,172] startTag[16,22]
    childNodes[0]: Element[22,67] name="head" name[23,27] content[28,67] startTag[22,28]
      childNodes[0]: Element[28,50] name="meta" selfClosing name[29,33] content[50,50] startTag[28,50]
        attributes: Attribute[34,49] name="charset" value="utf-8" name[34,41] value[43,48]
      childNodes[1]: Element[50,67] name="title" name[51,56] content[57,59] startTag[50,57] endTag[59,67]
        childNodes: Text[57,59] value="g5"
    childNodes[1]: Element[74,172] name="body" name[75,79] content[80,172] startTag[74,80]
      childNodes[0]: Element[80,157] name="main" name[81,85] content[94,150] startTag[80,94] endTag[150,157]
        attributes: Attribute[86,93] name="id" value="m5" name[86,88] value[90,92]
        childNodes[0]: Element[94,121] name="p" name[95,96] content[108,117] startTag[94,108] endTag[117,121]
          attributes: Attribute[97,107] name="data-i" value="5" name[97,103] value[105,106]
          childNodes: Text[108,117] value="A&B 5"
        childNodes[1]: Element[121,150] name="ul" name[122,124] content[125,145] startTag[121,125] endTag[145,150]
          childNodes[0]: Element[125,135] name="li" name[126,128] content[129,130] startTag[125,129] endTag[130,135]
            childNodes: Text[129,130] value="5"
          childNodes[1]: Element[135,145] name="li" name[136,138] content[139,140] startTag[135,139] endTag[140,145]
            childNodes: Text[139,140] value="5"
      childNodes[1]: Text[171,172] value="\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html
  ><head><meta charset="utf-8" /><title>g5</title></head
  ><body
    ><main id="m5"
      ><p data-i="5">A&amp;B 5</p
      ><ul><li>5</li><li>5</li></ul></main
    ></body
  ></html
>

```

## prints {"mode":"minify"}: code

```
<!doctype html><head><meta charset=utf-8><title>g5</title></head><body><main id=m5><p data-i=5>A&B 5<ul><li>5<li>5</ul></main>
</body></html>
```

## prints {"mode":"copy"}: code

```
<!doctype html>
<html><head><meta charset="utf-8"><title>g5</title></head><body><main id="m5"><p data-i="5">A&amp;B 5</p><ul><li>5</li><li>5</li></ul></main></body></html>

```
