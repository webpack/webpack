## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,8] ident[8,24] colon[24,25] whitespace[25,26] url[26,109|30,108] semicolon[109,110] whitespace[110,115] ident[115,131] colon[131,132] whitespace[132,133] function[133,137|133,136] string[137,154|138,153] right-parenthesis[154,155] semicolon[155,156] whitespace[156,161] ident[161,177] colon[177,178] whitespace[178,179] function[179,183|179,182] whitespace[183,184] string[184,201|185,200] whitespace[201,202] right-parenthesis[202,203] semicolon[203,204] whitespace[204,205] right-curly-bracket[205,206] whitespace[206,207] end=207
```

## parses: tree

```
Stylesheet[0,207]
  rules: QualifiedRule[0,206] block[2,206]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[8,109] name="background-image" name[8,24] value[26,109]
      value: Url[26,109] value="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" value[30,108]
    declarations[1]: Declaration[115,155] name="background-image" name[115,131] value[133,155]
      value: Function[133,155] name="url" name[133,136]
        value: String[137,154] value="./image (1).jpg" value[138,153]
    declarations[2]: Declaration[161,203] name="background-image" name[161,177] value[179,203]
      value: Function[179,203] name="url" name[179,182]
        value[0]: Whitespace[183,184] value=" "
        value[1]: String[184,201] value="./image (1).jpg" value[185,200]
        value[2]: Whitespace[201,202] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: url(data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7);
  background-image: url("./image (1).jpg");
  background-image: url("./image (1).jpg");
}

```

## prints {"mode":"minify"}: code

```
a{background-image:url(data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7);background-image:url("./image (1).jpg")}
```

## prints {"mode":"copy"}: code

```
a {
    background-image: url(data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7);
    background-image: url("./image (1).jpg");
    background-image: url( './image (1).jpg' );
}

```
