## tokenizes: tokens

```
enter:setext-heading[0,117] enter:chunk-text[0,108] enter:data[0,8] exit:data[0,8] enter:link[8,108] enter:label-link[8,88] enter:label-marker[8,9] exit:label-marker[8,9] enter:label-text[9,87] enter:chunk-text[9,87] enter:label-image[9,87] enter:label-marker[9,10] exit:label-marker[9,10] enter:label-link[10,28] enter:label-marker[10,11] exit:label-marker[10,11] enter:label-text[11,27] enter:chunk-text[11,27] enter:data[11,27] exit:data[11,27] exit:chunk-text[11,27] exit:label-text[11,27] enter:label-marker[27,28] exit:label-marker[27,28] exit:label-link[10,28] enter:resource[28,87] enter:resource-destination[29,86] exit:resource-destination[29,86] exit:resource[28,87] exit:label-image[9,87] exit:chunk-text[9,87] exit:label-text[9,87] enter:label-marker[87,88] exit:label-marker[87,88] exit:label-link[8,88] enter:resource[88,108] enter:resource-destination[89,107] exit:resource-destination[89,107] exit:resource[88,108] exit:link[8,108] exit:chunk-text[0,108] enter:setext-heading-line[109,117] exit:setext-heading-line[109,117] exit:setext-heading[0,117] end=117
```

## parses: tree

```
Root[0,117]
  children: Heading[0,117] value=1 setext
    children[0]: Text[0,7] value="Heading"
    children[1]: Text[7,8] value="\n"
    children[2]: Link[8,108] url[89,107]
      children: Image[9,87] url[29,86]
        children: Text[11,27] value="Shields.io badge"
```

## prints {"mode":"beautify"}: code

```
Heading
[![Shields.io badge](https://img.shields.io/badge/Shields.io-badge-brightgreen)](https://shields.io)
===
```

## prints {"mode":"copy"}: code

```
Heading
[![Shields.io badge](https://img.shields.io/badge/Shields.io-badge-brightgreen)](https://shields.io)
=======

```
