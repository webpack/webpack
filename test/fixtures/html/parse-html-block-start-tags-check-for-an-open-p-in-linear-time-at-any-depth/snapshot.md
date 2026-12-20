## tokenizes: tokens

```
length 2209, sha256 30d6a6bcfe6dd0b1
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,26|22,25] open[26,31|27,30] open[31,36|32,35] open[36,41|37,40] open[41,46|42,45] open[46,51|47,50] open[51,56|52,55] open[56,61|57,60] open[6
…
0] open[481,486|482,485] open[486,491|487,490] open[491,496|492,495] open[496,501|497,500] open[501,506|502,505] open[506,511|507,510] open[511,516|512,515] open[516,521|517,520] text[521,522] end=522
```

## parses: tree

```
length 19784, sha256 23bc4d1992524937
Document[0,522]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[15,522] name="body" name[16,
…
                                                                                                                                                                     childNodes: Text[521,522] value="x"
```

## parses: errors

```
warning[522,522]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
length 4249, sha256 dbab273ef6543441
<!doctype html><body
  ><div
    ><div
      ><div
        ><div
          ><div
            ><div
              ><div
                ><div
                  ><div
                    ><div
         
…
           ></div
                    ></div
                  ></div
                ></div
              ></div
            ></div
          ></div
        ></div
      ></div
    ></div
  ></body
>
```

## prints {"mode":"copy"}: code

```
length 522, sha256 ea758f2b158ac848
<!doctype html><body><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div
…
div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div>x
```

## prints {"mode":"minify"}: code

```
length 1129, sha256 d4e42f7d80a03926
<!doctype html><body><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div><div
…
></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></div></body>
```
