## tokenizes: tokens

```
attr[3,17|19,30|18,19|30,31]" open[0,32|1,2] attr[37,51|53,64|52,53|64,65]" open[32,66|33,36] end=66
```

## parses: tree

```
Document[0,66]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,66] name="e" name[1,2] content[32,66] startTag[0,32]
        attributes: Attribute[3,31] name="referrerpolicy" value="SaME-ORIGIN" name[3,17] value[19,30]
        childNodes: Element[32,66] name="img" selfClosing name[33,36] content[66,66] startTag[32,66]
          attributes: Attribute[37,65] name="referrerpolicy" value="SaME-ORIGIN" name[37,51] value[53,64]
```

## parses: errors

```
warning[0,32]:expected-doctype-but-got-start-tag warning[66,66]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<e referrerpolicy="SaME-ORIGIN"><img referrerpolicy="SaME-ORIGIN" /></e>
```

## prints {"mode":"minify"}: code

```
<e referrerpolicy=SaME-ORIGIN><img referrerpolicy=same-origin></e>
```

## prints {"mode":"copy"}: code

```
<e referrerpolicy="SaME-ORIGIN"><img referrerpolicy="SaME-ORIGIN">
```
