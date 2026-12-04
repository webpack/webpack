## tokenizes: tokens

```
doctype[0,64|10,14|23,51|54,62|-1,-1] open[64,71|65,69|69,70]/ end=71
```

## parses: tree

```
Document[0,71]
  childNodes[0]: Doctype[0,64] name="Root" publicId[23,51] systemId[54,62]
  childNodes[1]: Element[64,71] name="Root" selfClosing name[65,69] content[71,71] startTag[64,71]
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE Root PUBLIC "-//EXAMPLE//DTD ROOT 1.0//EN" "root.dtd"><Root/>
```
