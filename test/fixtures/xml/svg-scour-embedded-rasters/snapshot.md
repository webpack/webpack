## tokenizes: tokens

```
length 1244, sha256 ce2bda843bff5c65
comment[0,38|2,36|0,2]<? text[38,39] attr[44,49|51,77|50,51|77,78]" attr[79,90|93,121|92,93|121,122]" attr[123,128|130,133|129,130|133,134]" attr[135,141|143,146|142,143|146,147]" open[39,148|40,43] t
…
599,604|606,609|605,606|609,610]" attr[611,617|619,621|618,619|621,622]" attr[623,633|635,1126|634,635|1126,1127]" open[568,1129|569,574|1127,1128]/ text[1129,1130] close[1130,1136|1132,1135] end=1136
```

## parses: tree

```
length 3930, sha256 bed7ebdc882b4ab3
Document[0,1136]
  childNodes[0]: ProcessingInstruction[0,38] name="xml" value="version=\"1.0\" encoding=\"UTF-8\""
  childNodes[1]: Element[39,1136] name="svg" name[40,43] content[148,1130] startTag[
…
AAAAAAAAAAAAAAHCv/EABwRAAEDBQAAAAAAAAAAAAAAAAgAB7gJODl2eP/aAAwDAQACEQMRAD8AMeaF/u2aj5z1Fqp7oN4rxx2kn5cPuhV6LkzG7qOyYL2r/9k=" name[623,633] value[635,1126]
    childNodes[8]: Text[1129,1130] value="\n"
```

## prints {"mode":"beautify"}: code

```
length 1155, sha256 8b5cc443c94a783c
<?xml version="1.0" encoding="UTF-8"?><svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink= "http://www.w3.org/1999/xlink"
  width="170" height="210"
>
  <text x="10" y="20">Three different formats</
…
AAAAAAAAAAAAACv/EABoQAAEFAQAAAAAAAAAAAAAAAAgABQc3d7j/xAAVAQEBAAAAAAAAAAAAAAAAAAAHCv/EABwRAAEDBQAAAAAAAAAAAAAAAAgAB7gJODl2eP/aAAwDAQACEQMRAD8AMeaF/u2aj5z1Fqp7oN4rxx2kn5cPuhV6LkzG7qOyYL2r/9k="
/>
</svg>
```

## prints {"mode":"minify"}: code

```
length 1096, sha256 3feee685d89b60fd
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="170" height="210">
  <text x="10" y="20">Three different formats</text>
  <image id="png" x="10" y="30" width=
…
AAAAAAAAAAAAAACv/EABoQAAEFAQAAAAAAAAAAAAAAAAgABQc3d7j/xAAVAQEBAAAAAAAAAAAAAAAAAAAHCv/EABwRAAEDBQAAAAAAAAAAAAAAAAgAB7gJODl2eP/aAAwDAQACEQMRAD8AMeaF/u2aj5z1Fqp7oN4rxx2kn5cPuhV6LkzG7qOyYL2r/9k="/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
length 1083, sha256 c5b092fa0f6b2ce6
<svg height="210" width="170" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><text x="10" y="20">Three different formats</text><image height="50" width="150" x="10" y="3
…
AAAAAAAAAAAAAAACv/EABoQAAEFAQAAAAAAAAAAAAAAAAgABQc3d7j/xAAVAQEBAAAAAAAAAAAAAAAAAAAHCv/EABwRAAEDBQAAAAAAAAAAAAAAAAgAB7gJODl2eP/aAAwDAQACEQMRAD8AMeaF/u2aj5z1Fqp7oN4rxx2kn5cPuhV6LkzG7qOyYL2r/9k="/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
length 1096, sha256 3feee685d89b60fd
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="170" height="210">
  <text x="10" y="20">Three different formats</text>
  <image id="png" x="10" y="30" width=
…
AAAAAAAAAAAAAACv/EABoQAAEFAQAAAAAAAAAAAAAAAAgABQc3d7j/xAAVAQEBAAAAAAAAAAAAAAAAAAAHCv/EABwRAAEDBQAAAAAAAAAAAAAAAAgAB7gJODl2eP/aAAwDAQACEQMRAD8AMeaF/u2aj5z1Fqp7oN4rxx2kn5cPuhV6LkzG7qOyYL2r/9k="/>
</svg>
```

## prints {"mode":"copy"}: code

```
length 1136, sha256 fd4fab4ccdc86014
<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink= "http://www.w3.org/1999/xlink" width="170" height="210">
  <text x="10" y="20">Three different formats</text
…
AAAAAAAAAAAAAACv/EABoQAAEFAQAAAAAAAAAAAAAAAAgABQc3d7j/xAAVAQEBAAAAAAAAAAAAAAAAAAAHCv/EABwRAAEDBQAAAAAAAAAAAAAAAAgAB7gJODl2eP/aAAwDAQACEQMRAD8AMeaF/u2aj5z1Fqp7oN4rxx2kn5cPuhV6LkzG7qOyYL2r/9k="/>
</svg>
```
