## tokenizes: tokens

```
text[0,1] doctype[1,46|11,12|21,22|25,26|29,44] attr[49,50|52,53|51,52|53,54]" open[46,56|47,48|54,55]/ comment[56,64|60,61|56,60]<!-- comment[64,71|66,69|64,66]<? close[71,75|73,74] text[75,76] end=76
```

## parses: tree

```
Document[0,76]
  childNodes[0]: Doctype[1,46] name="d" publicId[21,22] systemId[25,26]
  childNodes[1]: Element[46,56] name="a" selfClosing name[47,48] content[56,56] startTag[46,56]
    attributes: Attribute[49,54] name="k" value="v" name[49,50] value[52,53]
  childNodes[2]: Comment[56,64] value="c"
  childNodes[3]: ProcessingInstruction[64,71] name="p" value="d"
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE d PUBLIC "p" 's' [<!ENTITY e "]">]><a k="v"/><!--c--><?p d?>
```

## prints {"mode":"minify"}: code

```
<!DOCTYPE d PUBLIC "p" 's' [<!ENTITY e "]">]><a k="v"/><?p d?>
```

## prints {"mode":"copy"}: code

```
x<!DOCTYPE d PUBLIC "p" 's' [<!ENTITY e "]">]><a k="v"/><!--c--><?p d?></a>y
```
