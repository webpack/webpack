## tokenizes: tokens

```
doctype[0,113|10,11|-1,-1|-1,-1|13,111] open[113,116|114,115] text[116,125] close[125,129|127,128] end=129
```

## parses: tree

```
Document[0,129]
  childNodes[0]: Doctype[0,113] name="d"
  childNodes[1]: Element[113,129] name="d" name[114,115] content[116,125] startTag[113,116] endTag[125,129]
    childNodes: Text[116,125] value="q&late;"
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE d [<!-- c --><?pi x?><!ENTITY % p "x"><!NOTATION n SYSTEM "a>b"><!ENTITY e 'q'>%p;<!ENTITY late "no">]><d>&e;&late;</d>
```

## prints {"xml":true,"mode":"beautify"}: code

```
<!DOCTYPE d [<!-- c --><?pi x?><!ENTITY % p "x"><!NOTATION n SYSTEM "a>b"><!ENTITY e 'q'>%p;<!ENTITY late "no">]><d>&e;&late;</d>
```
