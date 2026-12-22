## tokenizes: tokens

```
delim[0,1] ident[1,7] whitespace[7,8] left-curly-bracket[8,9] whitespace[9,10] ident[10,20] colon[20,21] whitespace[21,22] function[22,26|22,25] string[26,199|27,198] right-parenthesis[199,200] semicolon[200,201] whitespace[201,202] right-curly-bracket[202,203] whitespace[203,204] delim[204,205] ident[205,209] whitespace[209,210] left-curly-bracket[210,211] whitespace[211,212] ident[212,222] colon[222,223] whitespace[223,224] function[224,228|224,227] string[228,425|229,424] right-parenthesis[425,426] semicolon[426,427] whitespace[427,428] right-curly-bracket[428,429] whitespace[429,430] delim[430,431] ident[431,434] whitespace[434,435] left-curly-bracket[435,436] whitespace[436,437] ident[437,447] colon[447,448] whitespace[448,449] function[449,453|449,452] string[453,502|454,501] right-parenthesis[502,503] semicolon[503,504] whitespace[504,505] right-curly-bracket[505,506] whitespace[506,507] delim[507,508] ident[508,513] whitespace[513,514] left-curly-bracket[514,515] whitespace[515,516] ident[516,526] colon[526,527] whitespace[527,528] function[528,532|528,531] string[532,639|533,638] right-parenthesis[639,640] semicolon[640,641] whitespace[641,642] right-curly-bracket[642,643] whitespace[643,644] end=644
```

## parses: tree

```
Stylesheet[0,644]
  rules[0]: QualifiedRule[0,203] block[8,203]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,7] value="target"
    prelude[2]: Whitespace[7,8] value=" "
    declarations: Declaration[10,200] name="background" name[10,20] value[22,200]
      value: Function[22,200] name="url" name[22,25]
        value: String[26,199] value="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'>  <!-- view -->  <view id='a' viewBox='0 0 10 10'/>  <path id='long' d='M0 0h1'/>  <use href='%23long'/></svg>#a" value[27,198]
  rules[1]: QualifiedRule[204,429] block[210,429]
    prelude[0]: Delim[204,205] value="."
    prelude[1]: Ident[205,209] value="view"
    prelude[2]: Whitespace[209,210] value=" "
    declarations: Declaration[212,426] name="background" name[212,222] value[224,426]
      value: Function[224,426] name="url" name[224,227]
        value: String[228,425] value="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'>  <!-- view -->  <view id='a' viewBox='0 0 10 10'/>  <path id='long' d='M0 0h1'/>  <use href='%23long'/></svg>#svgView(viewBox(0,0,1,1))" value[229,424]
  rules[2]: QualifiedRule[430,506] block[435,506]
    prelude[0]: Delim[430,431] value="."
    prelude[1]: Ident[431,434] value="cut"
    prelude[2]: Whitespace[434,435] value=" "
    declarations: Declaration[437,503] name="background" name[437,447] value[449,503]
      value: Function[449,503] name="url" name[449,452]
        value: String[453,502] value="data:image/svg+xml,%3Csvg%20fill=%22#f00%22/%3E" value[454,501]
  rules[3]: QualifiedRule[507,643] block[514,643]
    prelude[0]: Delim[507,508] value="."
    prelude[1]: Ident[508,513] value="named"
    prelude[2]: Whitespace[513,514] value=" "
    declarations: Declaration[516,640] name="background" name[516,526] value[528,640]
      value: Function[528,640] name="url" name[528,531]
        value: String[532,639] value="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'><view id='a=b' viewBox='0 0 10 10'/></svg>#a=b" value[533,638]
```

## prints {"mode":"beautify"}: code

```
.target {
  background: url(
    "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'>  <!-- view -->  <view id='a' viewBox='0 0 10 10'/>  <path id='long' d='M0 0h1'/>  <use href='%23long'/></svg>#a"
  );
}
.view {
  background: url(
    "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'>  <!-- view -->  <view id='a' viewBox='0 0 10 10'/>  <path id='long' d='M0 0h1'/>  <use href='%23long'/></svg>#svgView(viewBox(0,0,1,1))"
  );
}
.cut {
  background: url("data:image/svg+xml,%3Csvg%20fill=%22#f00%22/%3E");
}
.named {
  background: url(
    "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'><view id='a=b' viewBox='0 0 10 10'/></svg>#a=b"
  );
}

```

## prints {"mode":"minify"}: code

```
.target{background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'>  <!-- view -->  <view id='a' viewBox='0 0 10 10'/>  <path id='long' d='M0 0h1'/>  <use href='%23long'/></svg>#a")}.view{background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'>  <!-- view -->  <view id='a' viewBox='0 0 10 10'/>  <path id='long' d='M0 0h1'/>  <use href='%23long'/></svg>#svgView(viewBox(0,0,1,1))")}.cut{background:url(data:image/svg+xml,<svg\ fill=%22#f00%22/>)}.named{background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'><view id='a=b' viewBox='0 0 10 10'/></svg>#a=b")}
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"builtin","options":{"svg":{"cleanupIds":true}}}}: code

```
.target{background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'>    <view id='a' viewBox='0 0 10 10'/>  <path id='long' d='M0 0h1'/>  <use href='%23long'/></svg>#a")}.view{background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'>    <view viewBox='0 0 10 10'/>  <path id='a' d='M0 0h1'/>  <use href='%23a'/></svg>#svgView(viewBox(0,0,1,1))")}.cut{background:url(data:image/svg+xml,<svg\ fill=%22#f00%22/>)}.named{background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'><view id='a=b' viewBox='0 0 10 10'/></svg>#a=b")}
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":{"name":"builtin","options":{"svg":{"cleanupIds":true}},"async":true}}: code

```
.target{background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'>    <view id='a' viewBox='0 0 10 10'/>  <path id='long' d='M0 0h1'/>  <use href='%23long'/></svg>#a")}.view{background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'>    <view viewBox='0 0 10 10'/>  <path id='a' d='M0 0h1'/>  <use href='%23a'/></svg>#svgView(viewBox(0,0,1,1))")}.cut{background:url(data:image/svg+xml,<svg\ fill=%22#f00%22/>)}.named{background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'><view id='a=b' viewBox='0 0 10 10'/></svg>#a=b")}
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
.target{background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'>  <!-- view -->  <view id='a' viewBox='0 0 10 10'/>  <path id='long' d='M0 0h1'/>  <use href='%23long'/></svg>#a")}.view{background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'>  <!-- view -->  <view id='a' viewBox='0 0 10 10'/>  <path id='long' d='M0 0h1'/>  <use href='%23long'/></svg>#svgView(viewBox(0,0,1,1))")}.cut{background:url(data:image/svg+xml,<svg\ fill=%22#f00%22/>)}.named{background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'><view id='a=b' viewBox='0 0 10 10'/></svg>#a=b")}
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
svg:"<svg xmlns='http://www.w3.org/2000/svg'>  <!-- view -->  <view id='a' viewBox='0 0 10 10'/>  <path id='long' d='M0 0h1'/>  <use href='#long'/></svg>" svg:"<svg xmlns='http://www.w3.org/2000/svg'>  <!-- view -->  <view id='a' viewBox='0 0 10 10'/>  <path id='long' d='M0 0h1'/>  <use href='#long'/></svg>" svg:"<svg xmlns='http://www.w3.org/2000/svg'><view id='a=b' viewBox='0 0 10 10'/></svg>"
```

## prints {"mode":"copy"}: code

```
.target { background: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'>  <!-- view -->  <view id='a' viewBox='0 0 10 10'/>  <path id='long' d='M0 0h1'/>  <use href='%23long'/></svg>#a"); }
.view { background: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'>  <!-- view -->  <view id='a' viewBox='0 0 10 10'/>  <path id='long' d='M0 0h1'/>  <use href='%23long'/></svg>#svgView(viewBox(0,0,1,1))"); }
.cut { background: url("data:image/svg+xml,%3Csvg%20fill=%22#f00%22/%3E"); }
.named { background: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'><view id='a=b' viewBox='0 0 10 10'/></svg>#a=b"); }

```
