## tokenizes: tokens

```
doctype[0,546|10,11|-1,-1|-1,-1|13,544] open[546,549|547,548] text[549,553] close[553,557|555,556] end=557
```

## parses: tree

```
length 5576928, sha256 84f113c5705bfbc7
Document[0,557]
  childNodes[0]: Doctype[0,546] name="r"
  childNodes[1]: Element[546,557] name="r" name[547,548] content[549,553] startTag[546,549] endTag[553,557]
    childNodes[0]: Element[549,553]
…
l1;&l1;&l1;&l2;&l2;&l2;&l3;&l3;&l3;&l3;&l3;&l3;&l3;&l3;&l5;&l5;&l5;&l5;&l5;&l5;&l5;&l5;&l5;&l6;&l6;&l6;&l6;&l6;&l6;&l6;&l6;&l6;&l7;&l7;&l7;&l7;&l7;&l7;&l7;&l7;&l7;&l8;&l8;&l8;&l8;&l8;&l8;&l8;&l8;&l8;"
```

## prints {"xml":true,"mode":"minify"}: code

```
length 557, sha256 0070224e9ce02726
<!DOCTYPE r [<!ENTITY m "<m/>"><!ENTITY l0 "&m;"><!ENTITY l1 "&l0;&l0;&l0;&l0;&l0;&l0;&l0;&l0;&l0;&l0;"><!ENTITY l2 "&l1;&l1;&l1;&l1;&l1;&l1;&l1;&l1;&l1;&l1;"><!ENTITY l3 "&l2;&l2;&l2;&l2;&l2;&l2;&l2;
…
&l5;&l5;&l5;&l5;&l5;"><!ENTITY l7 "&l6;&l6;&l6;&l6;&l6;&l6;&l6;&l6;&l6;&l6;"><!ENTITY l8 "&l7;&l7;&l7;&l7;&l7;&l7;&l7;&l7;&l7;&l7;"><!ENTITY l9 "&l8;&l8;&l8;&l8;&l8;&l8;&l8;&l8;&l8;&l8;">]><r>&l9;</r>
```

## parses {"check":{"fixture":"childCounts"}}: tree

```
length 5576928, sha256 84f113c5705bfbc7
Document[0,557]
  childNodes[0]: Doctype[0,546] name="r"
  childNodes[1]: Element[546,557] name="r" name[547,548] content[549,553] startTag[546,549] endTag[553,557]
    childNodes[0]: Element[549,553]
…
l1;&l1;&l1;&l2;&l2;&l2;&l3;&l3;&l3;&l3;&l3;&l3;&l3;&l3;&l5;&l5;&l5;&l5;&l5;&l5;&l5;&l5;&l5;&l6;&l6;&l6;&l6;&l6;&l6;&l6;&l6;&l6;&l7;&l7;&l7;&l7;&l7;&l7;&l7;&l7;&l7;&l8;&l8;&l8;&l8;&l8;&l8;&l8;&l8;&l8;"
```

## parses {"check":{"fixture":"childCounts"}}: check

```
{"children":[0,91601],"bounded":true}
```
