## tokenizes: tokens

```
attr[4,9|11,15|10,11|15,16]' open[0,18|1,2] text[18,19] close[19,24|21,22] end=24
```

## parses: tree

```
Document[0,24]
  childNodes: Element[0,24] name="a" name[1,2] content[18,19] startTag[0,18] endTag[19,24]
    attributes: Attribute[4,16] name="title" value="café" name[4,9] value[11,15]
    childNodes: Text[18,19] value="x"
```

## prints {"xml":true,"mode":"minify"}: code

```
<a title="café">x</a>
```

## prints {"print":"xmlMinify","minimizer":{"buffer":true,"asset":"data.xml"}}: code

```
<a title="café">x</a>
```

## prints {"print":"xmlMinify","minimizer":{"buffer":true,"asset":"data.xml"}}: minimizer

```
{}
```
