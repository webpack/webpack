## tokenizes: tokens

```
open[0,7|1,6] text[7,10] close[10,18|12,17] open[18,25|19,24] text[25,53] close[53,61|55,60] open[61,64|62,63] text[64,65] open[65,72|66,71] text[72,84] close[84,92|86,91] open[92,99|93,98] text[99,126] close[126,134|128,133] open[134,137|135,136] text[137,138] open[138,145|139,144] text[145,157] close[157,165|159,164] open[165,172|166,171] text[172,201] close[201,209|203,208] open[209,212|210,211] text[212,213] open[213,220|214,219] text[220,228] close[228,236|230,235] open[236,243|237,242] text[243,255] close[255,263|257,262] open[263,266|264,265] text[266,267] open[267,274|268,273] text[274,283] close[283,291|285,290] open[291,298|292,297] text[298,310] close[310,318|312,317] open[318,321|319,320] text[321,322] open[322,329|323,328] text[329,342] close[342,350|344,349] open[350,357|351,356] text[357,369] close[369,377|371,376] open[377,380|378,379] text[380,381] open[381,388|382,387] text[388,406] close[406,414|408,413] open[414,421|415,420] text[421,433] close[433,441|435,440] end=441
```

## parses: tree

```
Document[0,441]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,18] name="style" name[1,6] content[7,10] startTag[0,7] endTag[10,18]
        childNodes: Text[7,10] value="a{}"
      childNodes[1]: Element[18,61] name="style" name[19,24] content[25,53] startTag[18,25] endTag[53,61]
        childNodes: Text[25,53] value="@\\0 namespace x;b{color:red}"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[61,134] name="p" name[62,63] content[64,134] startTag[61,64]
        childNodes[0]: Text[64,65] value="1"
        childNodes[1]: Element[65,92] name="style" name[66,71] content[72,84] startTag[65,72] endTag[84,92]
          childNodes: Text[72,84] value="c{color:red}"
        childNodes[2]: Element[92,134] name="style" name[93,98] content[99,126] startTag[92,99] endTag[126,134]
          childNodes: Text[99,126] value="@na\\me\\space x;d{color:red}"
      childNodes[1]: Element[134,209] name="p" name[135,136] content[137,209] startTag[134,137]
        childNodes[0]: Text[137,138] value="2"
        childNodes[1]: Element[138,165] name="style" name[139,144] content[145,157] startTag[138,145] endTag[157,165]
          childNodes: Text[145,157] value="e{color:red}"
        childNodes[2]: Element[165,209] name="style" name[166,171] content[172,201] startTag[165,172] endTag[201,209]
          childNodes: Text[172,201] value="@\\6e\\\namespace x;f{color:red}"
      childNodes[2]: Element[209,263] name="p" name[210,211] content[212,263] startTag[209,212]
        childNodes[0]: Text[212,213] value="3"
        childNodes[1]: Element[213,236] name="style" name[214,219] content[220,228] startTag[213,220] endTag[228,236]
          childNodes: Text[220,228] value="g{--v:(x"
        childNodes[2]: Element[236,263] name="style" name[237,242] content[243,255] startTag[236,243] endTag[255,263]
          childNodes: Text[243,255] value="h{color:red}"
      childNodes[3]: Element[263,318] name="p" name[264,265] content[266,318] startTag[263,266]
        childNodes[0]: Text[266,267] value="4"
        childNodes[1]: Element[267,291] name="style" name[268,273] content[274,283] startTag[267,274] endTag[283,291]
          childNodes: Text[274,283] value="i{--v:(x\\"
        childNodes[2]: Element[291,318] name="style" name[292,297] content[298,310] startTag[291,298] endTag[310,318]
          childNodes: Text[298,310] value="j{color:red}"
      childNodes[4]: Element[318,377] name="p" name[319,320] content[321,377] startTag[318,321]
        childNodes[0]: Text[321,322] value="5"
        childNodes[1]: Element[322,350] name="style" name[323,328] content[329,342] startTag[322,329] endTag[342,350]
          childNodes: Text[329,342] value="k{color:red}\\"
        childNodes[2]: Element[350,377] name="style" name[351,356] content[357,369] startTag[350,357] endTag[369,377]
          childNodes: Text[357,369] value="l{color:red}"
      childNodes[5]: Element[377,441] name="p" name[378,379] content[380,441] startTag[377,380]
        childNodes[0]: Text[380,381] value="6"
        childNodes[1]: Element[381,414] name="style" name[382,387] content[388,406] startTag[381,388] endTag[406,414]
          childNodes: Text[388,406] value="m{color:red}url(x\\"
        childNodes[2]: Element[414,441] name="style" name[415,420] content[421,433] startTag[414,421] endTag[433,441]
          childNodes: Text[421,433] value="n{color:red}"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style
  >a{}</style
><style
  >@\0 namespace x;b{color:red}</style
><p
  >1<style>c{color:red}</style
  ><style>@na\me\space x;d{color:red}</style></p
><p>2<style>e{color:red}</style><style>@\6e\
amespace x;f{color:red}</style></p><p
  >3<style>g{--v:(x</style
  ><style>h{color:red}</style></p
><p
  >4<style>i{--v:(x\</style
  ><style>j{color:red}</style></p
><p
  >5<style>k{color:red}\</style
  ><style>l{color:red}</style></p
><p>6<style>m{color:red}url(x\</style><style>n{color:red}</style></p>
```

## prints {"mode":"minify"}: code

```
<style>a{}</style><style>@\0 namespace x;b{color:red}</style><p>1<style>c{color:red}</style><style>@na\me\space x;d{color:red}</style><p>2<style>e{color:red}</style><style>@\6e\
amespace x;f{color:red}</style><p>3<style>g{--v:(x</style><style>h{color:red}</style><p>4<style>i{--v:(x\</style><style>j{color:red}</style><p>5<style>k{color:red}\</style><style>l{color:red}</style><p>6<style>m{color:red}url(x\</style><style>n{color:red}</style>
```

## prints {"mode":"minify","mergeStyles":true}: code

```
<style>a{}@\0 namespace x;b{color:red}</style><p>1<style>c{color:red}</style><style>@na\me\space x;d{color:red}</style><p>2<style>e{color:red}@\6e\
amespace x;f{color:red}</style><p>3<style>g{--v:(x</style><style>h{color:red}</style><p>4<style>i{--v:(x�)}j{color:red}</style><p>5<style>k{color:red}�{}l{color:red}</style><p>6<style>m{color:red}url(x�){}n{color:red}</style>
```

## prints {"mode":"copy"}: code

```
<style>a{}</style><style>@\0 namespace x;b{color:red}</style><p>1<style>c{color:red}</style><style>@na\me\space x;d{color:red}</style><p>2<style>e{color:red}</style><style>@\6e\
amespace x;f{color:red}</style><p>3<style>g{--v:(x</style><style>h{color:red}</style><p>4<style>i{--v:(x\</style><style>j{color:red}</style><p>5<style>k{color:red}\</style><style>l{color:red}</style><p>6<style>m{color:red}url(x\</style><style>n{color:red}</style>
```
