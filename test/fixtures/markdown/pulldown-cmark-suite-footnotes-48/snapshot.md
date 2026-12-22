## tokenizes: tokens

```
enter:paragraph[0,70] enter:chunk-text[0,69] enter:data[0,58] exit:data[0,58] enter:data[58,69] exit:data[58,69] exit:chunk-text[0,69] exit:paragraph[0,70] enter:line-ending-blank[70,71] exit:line-ending-blank[70,71] enter:paragraph[71,84] enter:chunk-text[71,83] enter:data[71,83] exit:data[71,83] exit:chunk-text[71,83] exit:paragraph[71,84] enter:list-unordered[84,345] enter:list-item[84,159] enter:list-item-prefix[85,86] enter:list-item-marker[85,86] exit:list-item-marker[85,86] exit:list-item-prefix[85,86] enter:chunk-text[87,158] enter:link[87,158] enter:label-link[87,113] enter:label-marker[87,88] exit:label-marker[87,88] enter:label-text[88,112] enter:chunk-text[88,112] enter:data[88,112] exit:data[88,112] exit:chunk-text[88,112] exit:label-text[88,112] enter:label-marker[112,113] exit:label-marker[112,113] exit:label-link[87,113] enter:resource[113,158] enter:resource-destination[114,157] exit:resource-destination[114,157] exit:resource[113,158] exit:link[87,158] exit:chunk-text[87,158] exit:list-item[84,159] enter:list-item[159,255] enter:list-item-prefix[160,161] enter:list-item-marker[160,161] exit:list-item-marker[160,161] exit:list-item-prefix[160,161] enter:chunk-text[162,254] enter:link[162,254] enter:label-link[162,209] enter:label-marker[162,163] exit:label-marker[162,163] enter:label-text[163,208] enter:chunk-text[163,208] enter:data[163,208] exit:data[163,208] exit:chunk-text[163,208] exit:label-text[163,208] enter:label-marker[208,209] exit:label-marker[208,209] exit:label-link[162,209] enter:resource[209,254] enter:resource-destination[210,253] exit:resource-destination[210,253] exit:resource[209,254] exit:link[162,254] exit:chunk-text[162,254] exit:list-item[159,255] enter:list-item[255,345] enter:list-item-prefix[256,257] enter:list-item-marker[256,257] exit:list-item-marker[256,257] exit:list-item-prefix[256,257] enter:chunk-text[258,344] enter:link[258,344] enter:label-link[258,299] enter:label-marker[258,259] exit:label-marker[258,259] enter:label-text[259,298] enter:chunk-text[259,298] enter:data[259,298] exit:data[259,298] exit:chunk-text[259,298] exit:label-text[259,298] enter:label-marker[298,299] exit:label-marker[298,299] exit:label-link[258,299] enter:resource[299,344] enter:resource-destination[300,343] exit:resource-destination[300,343] exit:resource[299,344] exit:link[258,344] exit:chunk-text[258,344] exit:list-item[255,345] exit:list-unordered[84,345] end=345
```

## parses: tree

```
Root[0,345]
  children[0]: Paragraph[0,70]
    children: Text[0,69] value="Songs that simply loop are a popular way to annoy people. [^examples]"
  children[1]: Paragraph[71,84]
    children: Text[71,83] value="[^examples]:"
  children[2]: List[84,345]
    children[0]: ListItem[84,159]
      children: Paragraph[87,159]
        children: Link[87,158] url[114,157]
          children: Text[88,112] value="The song that never ends"
    children[1]: ListItem[159,255]
      children: Paragraph[162,255]
        children: Link[162,254] url[210,253]
          children: Text[163,208] value="I know a song that gets on everybody's nerves"
    children[2]: ListItem[255,345]
      children: Paragraph[258,345]
        children: Link[258,344] url[300,343]
          children: Text[259,298] value="Ninety-nine bottles of beer on the wall"
```

## prints {"mode":"beautify"}: code

```
Songs that simply loop are a popular way to annoy people. [^examples]

[^examples]:

* [The song that never ends](https://www.youtube.com/watch?v=0U2zJOryHKQ)
* [I know a song that gets on everybody's nerves](https://www.youtube.com/watch?v=TehWI09qxls)
* [Ninety-nine bottles of beer on the wall](https://www.youtube.com/watch?v=qVjCag8XoHQ)
```

## prints {"mode":"copy"}: code

```
Songs that simply loop are a popular way to annoy people. [^examples]

[^examples]:
 * [The song that never ends](https://www.youtube.com/watch?v=0U2zJOryHKQ)
 * [I know a song that gets on everybody's nerves](https://www.youtube.com/watch?v=TehWI09qxls)
 * [Ninety-nine bottles of beer on the wall](https://www.youtube.com/watch?v=qVjCag8XoHQ)

```
