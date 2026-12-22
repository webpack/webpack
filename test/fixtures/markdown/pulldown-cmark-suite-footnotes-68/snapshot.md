## tokenizes: tokens

```
enter:paragraph[0,70] enter:chunk-text[0,69] enter:data[0,58] exit:data[0,58] enter:data[58,69] exit:data[58,69] exit:chunk-text[0,69] exit:paragraph[0,70] enter:line-ending-blank[70,71] exit:line-ending-blank[70,71] enter:paragraph[71,354] enter:chunk-text[71,353] enter:data[71,90] exit:data[71,90] enter:link[90,161] enter:label-link[90,116] enter:label-marker[90,91] exit:label-marker[90,91] enter:label-text[91,115] enter:chunk-text[91,115] enter:data[91,115] exit:data[91,115] exit:chunk-text[91,115] exit:label-text[91,115] enter:label-marker[115,116] exit:label-marker[115,116] exit:label-link[90,116] enter:resource[116,161] enter:resource-destination[117,160] exit:resource-destination[117,160] exit:resource[116,161] exit:link[90,161] enter:data[161,168] exit:data[161,168] enter:link[168,260] enter:label-link[168,215] enter:label-marker[168,169] exit:label-marker[168,169] enter:label-text[169,214] enter:chunk-text[169,214] enter:data[169,214] exit:data[169,214] exit:chunk-text[169,214] exit:label-text[169,214] enter:label-marker[214,215] exit:label-marker[214,215] exit:label-link[168,215] enter:resource[215,260] enter:resource-destination[216,259] exit:resource-destination[216,259] exit:resource[215,260] exit:link[168,260] enter:data[260,267] exit:data[260,267] enter:link[267,353] enter:label-link[267,308] enter:label-marker[267,268] exit:label-marker[267,268] enter:label-text[268,307] enter:chunk-text[268,307] enter:data[268,307] exit:data[268,307] exit:chunk-text[268,307] exit:label-text[268,307] enter:label-marker[307,308] exit:label-marker[307,308] exit:label-link[267,308] enter:resource[308,353] enter:resource-destination[309,352] exit:resource-destination[309,352] exit:resource[308,353] exit:link[267,353] exit:chunk-text[71,353] exit:paragraph[71,354] end=354
```

## parses: tree

```
Root[0,354]
  children[0]: Paragraph[0,70]
    children: Text[0,69] value="Songs that simply loop are a popular way to annoy people. [^examples]"
  children[1]: Paragraph[71,354]
    children[0]: Text[71,83] value="[^examples]:"
    children[1]: Text[83,84] value="\n"
    children[2]: Text[88,90] value="* "
    children[3]: Link[90,161] url[117,160]
      children: Text[91,115] value="The song that never ends"
    children[4]: Text[161,162] value="\n"
    children[5]: Text[166,168] value="* "
    children[6]: Link[168,260] url[216,259]
      children: Text[169,214] value="I know a song that gets on everybody's nerves"
    children[7]: Text[260,261] value="\n"
    children[8]: Text[265,267] value="* "
    children[9]: Link[267,353] url[309,352]
      children: Text[268,307] value="Ninety-nine bottles of beer on the wall"
```

## prints {"mode":"beautify"}: code

```
Songs that simply loop are a popular way to annoy people. [^examples]

[^examples]:
    * [The song that never ends](https://www.youtube.com/watch?v=0U2zJOryHKQ)
    * [I know a song that gets on everybody's nerves](https://www.youtube.com/watch?v=TehWI09qxls)
    * [Ninety-nine bottles of beer on the wall](https://www.youtube.com/watch?v=qVjCag8XoHQ)
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
Songs that simply loop are a popular way to annoy people. [^examples]

[^examples]: * [The song that never ends](https://www.youtube.com/watch?v=0U2zJOryHKQ)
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
