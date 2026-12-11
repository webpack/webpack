## tokenizes: tokens

```
enter:paragraph[0,91] enter:chunk-text[0,90] enter:data[0,72] exit:data[0,72] enter:data[72,90] exit:data[72,90] exit:chunk-text[0,90] exit:paragraph[0,91] end=91
```

## parses: tree

```
Root[0,91]
  children: Paragraph[0,91]
    children: Text[0,90] value="+++\ndate: '2017-10-10T22:49:47.369Z'\ntitle: 'My Post Title'\ncategories: ['foo', 'bar']\n+++"
```

## prints {"mode":"beautify"}: code

```
+++
date: '2017-10-10T22:49:47.369Z'
title: 'My Post Title'
categories: ['foo', 'bar']
+++
```
