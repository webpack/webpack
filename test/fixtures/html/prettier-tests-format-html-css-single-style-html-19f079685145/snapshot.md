## tokenizes: tokens

```
open[0,7|1,6] text[7,24] close[24,32|26,31] text[32,33] open[33,40|34,39] text[40,149] close[149,157|151,156] text[157,158] end=158
```

## parses: tree

```
Document[0,158]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,32] name="style" name[1,6] content[7,24] startTag[0,7] endTag[24,32]
        childNodes: Text[7,24] value="a { color: red; }"
      childNodes[1]: Text[32,33] value="\n"
      childNodes[2]: Element[33,157] name="style" name[34,39] content[40,149] startTag[33,40] endTag[149,157]
        childNodes: Text[40,149] value="\n  h1 {\n    font-size: 120%;\n    font-family: Verdana, Arial, Helvetica, sans-serif;\n    color: #333366;\n  }\n"
      childNodes[3]: Text[157,158] value="\n"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>a { color: red; }</style>
<style>
  h1 {
    font-size: 120%;
    font-family: Verdana, Arial, Helvetica, sans-serif;
    color: #333366;
  }
</style>

```

## prints {"mode":"minify"}: code

```
<style>a { color: red; }</style><style>
  h1 {
    font-size: 120%;
    font-family: Verdana, Arial, Helvetica, sans-serif;
    color: #333366;
  }
</style>
```
