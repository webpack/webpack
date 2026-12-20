## tokenizes: tokens

```
enter:paragraph[0,91] enter:chunk-text[0,90] enter:data[0,72] exit:data[0,72] enter:data[72,90] exit:data[72,90] exit:chunk-text[0,90] exit:paragraph[0,91] end=91
```

## parses: tree

```
Root[0,91]
  children: Paragraph[0,91]
    children[0]: Text[0,3] value="+++"
    children[1]: Text[3,4] value="\n"
    children[2]: Text[4,36] value="date: '2017-10-10T22:49:47.369Z'"
    children[3]: Text[36,37] value="\n"
    children[4]: Text[37,59] value="title: 'My Post Title'"
    children[5]: Text[59,60] value="\n"
    children[6]: Text[60,86] value="categories: ['foo', 'bar']"
    children[7]: Text[86,87] value="\n"
    children[8]: Text[87,90] value="+++"
```

## prints {"mode":"beautify"}: code

```
+++
date: '2017-10-10T22:49:47.369Z'
title: 'My Post Title'
categories: ['foo', 'bar']
+++
```

## prints {"mode":"copy"}: code

```
+++
date: '2017-10-10T22:49:47.369Z'
title: 'My Post Title'
categories: ['foo', 'bar']
+++

```
