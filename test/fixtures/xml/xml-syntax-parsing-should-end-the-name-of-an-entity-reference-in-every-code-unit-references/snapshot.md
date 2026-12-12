## tokenizes: tokens

```
warning[0,0]:unexpected-null-character text[0,302] attr[308,312|-1,-1] open[302,313|303,307] text[313,327680] end=327680
```

## parses: tree

```
length 337827, sha256 5f52798df7682984
Document[0,327680]
  childNodes: Element[302,327680] name="m;&n" name[303,307] content[313,327680] startTag[302,313]
    attributes: Attribute[308,312] name="m;&n" name[308,312]
    childNodes: Text[3
…
n￘m;&n￙m;&nￚm;&nￛm;&nￜm;&n￝m;&n￞m;&n￟m;&n￠m;&n￡m;&n￢m;&n￣m;&n￤m;&n￥m;&n￦m;&n￧m;&n￨m;&n￩m;&n￪m;&n￫m;&n￬m;&n￭m;&n￮m;&n￯m;&n￰m;&n￱m;&n￲m;&n￳m;&n￴m;&n￵m;&n￶m;&n￷m;&n￸m;&n￹m;&n￺m;&n￻m;&n￼m;&n�m;&n￾m;&n￿m;"
```

## parses: errors

```
warning[0,0]:unexpected-null-character
```

## prints {"mode":"beautify"}: code

```
length 337628, sha256 44d4bde4351fd1af
"<m;&n=m;&n>m;&n?m;&n@m;&nAm;&nBm;&nCm;&nDm;&nEm;&nFm;&nGm;&nHm;&nIm;&nJm;&nKm;&nLm;&nMm;&nNm;&nOm;&nPm;&nQm;&nRm;&nSm;&nTm;&nUm;&nVm;&nWm;&nXm;&nYm;&nZm;&n[m;&n\\m;&n]m;&n^m;&n_m;&n`m;&nam;&nbm;&ncm;
…
m;&nￚm;&nￛm;&nￜm;&n￝m;&n￞m;&n￟m;&n￠m;&n￡m;&n￢m;&n￣m;&n￤m;&n￥m;&n￦m;&n￧m;&n￨m;&n￩m;&n￪m;&n￫m;&n￬m;&n￭m;&n￮m;&n￯m;&n￰m;&n￱m;&n￲m;&n￳m;&n￴m;&n￵m;&n￶m;&n￷m;&n￸m;&n￹m;&n￺m;&n￻m;&n￼m;&n�m;&n￾m;&n￿m;</m;&n>"
```

## prints {"mode":"minify"}: code

```
length 337645, sha256 c63f242a23b3a5f8
"<m;&n m;&n=\"\"><![CDATA[m;&n?m;&n@m;&nAm;&nBm;&nCm;&nDm;&nEm;&nFm;&nGm;&nHm;&nIm;&nJm;&nKm;&nLm;&nMm;&nNm;&nOm;&nPm;&nQm;&nRm;&nSm;&nTm;&nUm;&nVm;&nWm;&nXm;&nYm;&nZm;&n[m;&n\\m;&n]m;&n^m;&n_m;&n`m;&
…
nￚm;&nￛm;&nￜm;&n￝m;&n￞m;&n￟m;&n￠m;&n￡m;&n￢m;&n￣m;&n￤m;&n￥m;&n￦m;&n￧m;&n￨m;&n￩m;&n￪m;&n￫m;&n￬m;&n￭m;&n￮m;&n￯m;&n￰m;&n￱m;&n￲m;&n￳m;&n￴m;&n￵m;&n￶m;&n￷m;&n￸m;&n￹m;&n￺m;&n￻m;&n￼m;&n�m;&n￾m;&n￿m;]]></m;&n>"
```

## prints {"mode":"copy"}: code

```
length 338064, sha256 e66e4475da2d4e7d
"&n\u0000m;&n\u0001m;&n\u0002m;&n\u0003m;&n\u0004m;&n\u0005m;&n\u0006m;&n\u0007m;&n\bm;&n\tm;&n\nm;&n\u000bm;&n\fm;&n\rm;&n\u000em;&n\u000fm;&n\u0010m;&n\u0011m;&n\u0012m;&n\u0013m;&n\u0014m;&n\u0015m
…
n￘m;&n￙m;&nￚm;&nￛm;&nￜm;&n￝m;&n￞m;&n￟m;&n￠m;&n￡m;&n￢m;&n￣m;&n￤m;&n￥m;&n￦m;&n￧m;&n￨m;&n￩m;&n￪m;&n￫m;&n￬m;&n￭m;&n￮m;&n￯m;&n￰m;&n￱m;&n￲m;&n￳m;&n￴m;&n￵m;&n￶m;&n￷m;&n￸m;&n￹m;&n￺m;&n￻m;&n￼m;&n�m;&n￾m;&n￿m;"
```
