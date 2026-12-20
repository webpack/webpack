## tokenizes: tokens

```
enter:paragraph[0,139] enter:chunk-text[0,138] enter:data[0,138] exit:data[0,138] exit:chunk-text[0,138] exit:paragraph[0,139] enter:line-ending-blank[139,141] exit:line-ending-blank[139,141] enter:paragraph[141,482] enter:chunk-text[141,481] enter:data[141,481] exit:data[141,481] exit:chunk-text[141,481] exit:paragraph[141,482] enter:line-ending-blank[482,484] exit:line-ending-blank[482,484] enter:paragraph[484,583] enter:chunk-text[484,582] enter:data[484,582] exit:data[484,582] exit:chunk-text[484,582] exit:paragraph[484,583] end=583
```

## parses: tree

```
Root[0,583]
  children[0]: Paragraph[0,139]
    children[0]: Text[0,78] value="Hic dicta et recusandae incidunt. Reiciendis saepe voluptatem tempore rem aut."
    children[1]: Text[78,79] value="\n"
    children[2]: Text[79,138] value="Iusto sapiente impedit. Laudantium ut id non et aperiam ab."
  children[1]: Paragraph[141,482]
    children[0]: Text[141,195] value="Sit minus architecto quas quibusdam sed ipsam aut eum."
    children[1]: Text[195,196] value="\n"
    children[2]: Text[196,338] value="Dolores tempora reiciendis magni blanditiis laborum aliquid rem corporis enim. Et consectetur quo sed excepturi soluta repudiandae commodi id."
    children[3]: Text[338,339] value="\n"
    children[4]: Text[339,406] value="Eum possimus optio distinctio incidunt quasi optio culpa accusamus."
    children[5]: Text[406,407] value="\n"
    children[6]: Text[407,481] value="Architecto esse ut aut autem ullam consequatur reiciendis aliquid dolorum."
  children[2]: Paragraph[484,583]
    children[0]: Text[484,537] value="Et quam mollitia velit iste enim exercitationem nemo."
    children[1]: Text[537,538] value="\n"
    children[2]: Text[538,582] value="Hic dignissimos eos et. Eos eos consequatur."
```

## prints {"mode":"beautify"}: code

```
Hic dicta et recusandae incidunt. Reiciendis saepe voluptatem tempore rem aut.
Iusto sapiente impedit. Laudantium ut id non et aperiam ab.

Sit minus architecto quas quibusdam sed ipsam aut eum.
Dolores tempora reiciendis magni blanditiis laborum aliquid rem corporis enim. Et consectetur quo sed excepturi soluta repudiandae commodi id.
Eum possimus optio distinctio incidunt quasi optio culpa accusamus.
Architecto esse ut aut autem ullam consequatur reiciendis aliquid dolorum.

Et quam mollitia velit iste enim exercitationem nemo.
Hic dignissimos eos et. Eos eos consequatur.
```

## prints {"mode":"copy"}: code

```
Hic dicta et recusandae incidunt. Reiciendis saepe voluptatem tempore rem aut.
Iusto sapiente impedit. Laudantium ut id non et aperiam ab.
 
Sit minus architecto quas quibusdam sed ipsam aut eum.
Dolores tempora reiciendis magni blanditiis laborum aliquid rem corporis enim. Et consectetur quo sed excepturi soluta repudiandae commodi id.
Eum possimus optio distinctio incidunt quasi optio culpa accusamus.
Architecto esse ut aut autem ullam consequatur reiciendis aliquid dolorum.
 
Et quam mollitia velit iste enim exercitationem nemo.
Hic dignissimos eos et. Eos eos consequatur.

```
