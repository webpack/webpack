## tokenizes: tokens

```
text[0,1] doctype[1,80|11,12|21,22|25,26|29,77] end=80
```

## parses: tree

```
Document[0,80]
  childNodes: Doctype[1,80] name="r" publicId[21,22] systemId[25,26]
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE r PUBLIC "p" 's' [<!ENTITY e "]"><!ENTITY f ']'><!-- ] --><?pi ]?>] >
```

## prints {"mode":"copy"}: code

```
a<!DOCTYPE r PUBLIC "p" 's' [<!ENTITY e "]"><!ENTITY f ']'><!-- ] --><?pi ]?>] >
```
