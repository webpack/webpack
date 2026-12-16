## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] ([12,13] name[13,14] )[14,15] comment[16,23|18,21|16,18]/* comment[24,31|26,29|24,26]/* =>[32,34] name[35,36] ;[36,37] const[38,43] name[44,47] =[48,49] ([50,51] name[51,52] )[52,53] comment[54,61|56,59|54,56]/* comment[61,68|63,66|61,63]/* =>[69,71] name[72,73] ;[73,74] const[75,80] name[81,84] =[85,86] ([87,88] name[88,89] )[89,90] comment[91,98|93,96|91,93]/* comment[101,108|103,106|101,103]/* =>[109,111] name[112,113] ;[113,114] const[116,121] name[122,124] =[125,126] name[127,132] ([133,134] name[134,135] )[135,136] comment[137,144|139,142|137,139]/* comment[145,152|147,150|145,147]/* =>[153,155] name[156,157] ;[157,158] const[159,164] name[165,167] =[168,169] name[170,171] comment[172,179|174,177|172,174]/* comment[180,187|182,185|180,182]/* comment[188,195|190,193|188,190]/* =>[196,198] name[199,200] ;[200,201] const[202,207] name[208,210] =[211,212] ([213,214] name[214,215] )[215,216] comment[217,224|219,222|217,219]/* comment[224,231|226,229|224,226]/* comment[232,239|234,237|232,234]/* =>[240,242] name[243,244] ;[244,245] end=246
```

## parses: tree

```
Program[0,246] sourceType="module"
  body[0]: VariableDeclaration[0,37] kind="const"
    declarations: VariableDeclarator[6,36]
      id: Identifier[6,9] name="f11"
      init: ArrowFunctionExpression[12,36] expression
        params: Identifier[13,14] name="a"
        body: Identifier[35,36] name="a"
  body[1]: VariableDeclaration[38,74] kind="const"
    declarations: VariableDeclarator[44,73]
      id: Identifier[44,47] name="f12"
      init: ArrowFunctionExpression[50,73] expression
        params: Identifier[51,52] name="a"
        body: Identifier[72,73] name="a"
  body[2]: VariableDeclaration[75,114] kind="const"
    declarations: VariableDeclarator[81,113]
      id: Identifier[81,84] name="f13"
      init: ArrowFunctionExpression[87,113] expression
        params: Identifier[88,89] name="a"
        body: Identifier[112,113] name="a"
  body[3]: VariableDeclaration[116,158] kind="const"
    declarations: VariableDeclarator[122,157]
      id: Identifier[122,124] name="f2"
      init: ArrowFunctionExpression[127,157] expression async
        params: Identifier[134,135] name="a"
        body: Identifier[156,157] name="a"
  body[4]: VariableDeclaration[159,201] kind="const"
    declarations: VariableDeclarator[165,200]
      id: Identifier[165,167] name="f3"
      init: ArrowFunctionExpression[170,200] expression
        params: Identifier[170,171] name="a"
        body: Identifier[199,200] name="a"
  body[5]: VariableDeclaration[202,245] kind="const"
    declarations: VariableDeclarator[208,244]
      id: Identifier[208,210] name="f4"
      init: ArrowFunctionExpression[213,244] expression
        params: Identifier[214,215] name="a"
        body: Identifier[243,244] name="a"
```

## prints {"mode":"beautify"}: code

```
const f11 = (a) => a;
const f12 = (a) => a;
const f13 = (a) => a;

const f2 = async (a) => a;
const f3 = (a) => a;
const f4 = (a) => a;
```

## prints {"mode":"minify"}: code

```
const f11=a=>a;const f12=a=>a;const f13=a=>a;const f2=async a=>a;const f3=a=>a;const f4=a=>a;
```

## prints {"mode":"copy"}: code

```
const f11 = (a) /* b */ /* c */ => a;
const f12 = (a) /* b *//* c */ => a;
const f13 = (a) /* b */   /* c */ => a;

const f2 = async (a) /* b */ /* c */ => a;
const f3 = a /* b */ /* c */ /* d */ => a;
const f4 = (a) /* b *//* c */ /* d */ => a;

```
