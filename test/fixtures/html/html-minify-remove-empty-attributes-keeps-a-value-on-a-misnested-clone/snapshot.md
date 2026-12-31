## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,21] text[22,23] close[23,31|25,30] attr[34,39|40,44] attr[45,47|48,49] attr[50,55|56,65] attr[66,70|71,73] attr[74,79|81,81|80,81|81,82]" open[31,83|32,33] text[83,86] open[86,91|87,90] text[91,94] close[94,98|96,97] close[98,104|100,103] text[104,105] end=105
```

## parses: tree

```
Document[0,105]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[15,31] name="title" name[16,21] content[22,23] startTag[15,22] endTag[23,31]
        childNodes: Text[22,23] value="t"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[31,83] name="a" name[32,33] content[83,83] startTag[31,83]
        attributes[0]: Attribute[34,44] name="class" value="link" name[34,39] value[40,44]
        attributes[1]: Attribute[45,49] name="id" value="x" name[45,47] value[48,49]
        attributes[2]: Attribute[50,65] name="style" value="color:red" name[50,55] value[56,65]
        attributes[3]: Attribute[66,73] name="href" value="/y" name[66,70] value[71,73]
        attributes[4]: Attribute[74,82] name="title" name[74,79] value[81,81]
        childNodes: Text[83,86] value="one"
      childNodes[1]: Element[86,104] name="div" name[87,90] content[91,98] startTag[86,91] endTag[98,104]
        childNodes: Element[0,98] name="a"
          attributes[0]: Attribute[-1,-1] name="class" value="link"
          attributes[1]: Attribute[-1,-1] name="id" value="x"
          attributes[2]: Attribute[-1,-1] name="style" value="color:red"
          attributes[3]: Attribute[-1,-1] name="href" value="/y"
          attributes[4]: Attribute[-1,-1] name="title"
          childNodes: Text[91,94] value="two"
      childNodes[2]: Text[104,105] value="\n"
```

## parses: errors

```
warning[94,98]:adoption-agency-1.3
```

## prints {"mode":"beautify"}: code

```
<!doctype html><title>t</title><a
  class="link"
  id="x"
  style="color:red"
  href="/y"
  title=""
  >one</a
><div><a class="link" id="x" style="color:red" href="/y" title>two</a></div>

```

## prints {"mode":"minify"}: code

```
<!doctype html><title>t</title><a class=link id=x style=color:red href=/y title>one</a><div><a class=link id=x style=color:red href=/y title>two</a></div>

```

## prints {"mode":"minify","removeEmptyAttributes":true}: code

```
<!doctype html><title>t</title><a class=link id=x style=color:red href=/y title>one</a><div><a class=link id=x style=color:red href=/y title>two</a></div>

```

## prints {"mode":"copy"}: code

```
<!doctype html><title>t</title><a class=link id=x style=color:red href=/y title="">one<div>two</a></div>

```
