## tokenizes: tokens

```
enter:paragraph[0,73] enter:chunk-text[0,72] enter:data[0,72] exit:data[0,72] exit:chunk-text[0,72] exit:paragraph[0,73] enter:line-ending-blank[73,74] exit:line-ending-blank[73,74] enter:paragraph[74,102] enter:chunk-text[74,101] enter:data[74,101] exit:data[74,101] exit:chunk-text[74,101] exit:paragraph[74,102] enter:line-ending-blank[102,103] exit:line-ending-blank[102,103] enter:paragraph[103,145] enter:chunk-text[103,144] enter:autolink[103,114] enter:autolink-protocol[104,113] exit:autolink-protocol[104,113] exit:autolink[103,114] enter:data[114,144] exit:data[114,144] exit:chunk-text[103,144] exit:paragraph[103,145] end=145
```

## parses: tree

```
Root[0,145]
  children[0]: Paragraph[0,73]
    children: Text[0,72] value="http://a_b.c.d http://a.b_c/ http://a_b.c www.a.b_c www.a.b_ http://a.éb"
  children[1]: Paragraph[74,102]
    children: Text[74,101] value="http://a.b—c www.a https://"
  children[2]: Paragraph[103,145]
    children[0]: Link[103,114] autolink url[104,113]
      children: Text[104,113] value="a+b.c-1:x"
    children[1]: Text[114,139] value=" https://a_b.c, www.a_b.c"
    children[2]: Text[139,144] value="&"
```

## prints {"mode":"beautify"}: code

```
http://a_b.c.d http://a.b_c/ http://a_b.c www.a.b_c www.a.b_ http://a.éb

http://a.b—c www.a https://

<a+b.c-1:x> https://a_b.c, www.a_b.c&amp;
```

## prints {"mode":"copy"}: code

```
http://a_b.c.d http://a.b_c/ http://a_b.c www.a.b_c www.a.b_ http://a.éb

http://a.b—c www.a https://

<a+b.c-1:x> https://a_b.c, www.a_b.c&amp;

```
