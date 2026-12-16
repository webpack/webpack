## tokenizes: tokens

```
open[0,7|1,6] attr[14,21|-1,-1] attr[22,26|27,35] open[7,36|8,13] end=36
```

## parses: tree

```
Document[0,36]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,7] name="input" selfClosing name[1,6] content[7,7] startTag[0,7]
      childNodes[1]: Element[7,36] name="input" selfClosing name[8,13] content[36,36] startTag[7,36]
        attributes[0]: Attribute[14,21] name="checked" name[14,21]
        attributes[1]: Attribute[22,35] name="type" value="checkbox" name[22,26] value[27,35]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input /><input checked type="checkbox" />
```

## prints {"mode":"minify"}: code

```
<input><input checked type=checkbox>
```

## prints {"mode":"minify","removeRedundantAttributes":"all","sortAttributes":true}: code

```
<input><input checked type=checkbox>
```

## prints {"mode":"copy"}: code

```
<input><input checked type=checkbox>
```
