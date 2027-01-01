## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] [[12,13] ][13,14] ;[14,15] function[16,24] name[25,30] ([30,31] name[31,35] )[35,36] {[37,38] const[40,45] name[46,50] =[51,52] num[53,59] ;[59,60] name[62,65] .[65,66] name[66,70] ([70,71] name[71,75] )[75,76] ;[76,77] name[79,83] .[83,84] name[84,88] ([88,89] name[89,93] )[93,94] ;[94,95] }[96,97] function[98,106] name[107,113] ([113,114] name[114,118] )[118,119] {[120,121] const[123,128] name[129,133] =[134,135] string[136,160|137,159]="a much longer constant" ;[160,161] name[163,166] .[166,167] name[167,171] ([171,172] name[172,176] )[176,177] ;[177,178] name[180,184] .[184,185] name[185,189] ([189,190] name[190,194] )[194,195] ;[195,196] }[197,198] function[199,207] name[208,213] ([213,214] name[214,218] )[218,219] {[220,221] const[223,228] name[229,233] =[234,235] num[236,242] ;[242,243] name[245,248] .[248,249] name[249,253] ([253,254] name[254,258] )[258,259] ;[259,260] name[262,266] .[266,267] name[267,271] ([271,272] name[272,276] )[276,277] ;[277,278] name[280,284] .[284,285] name[285,289] ([289,290] name[290,294] )[294,295] ;[295,296] name[298,302] .[302,303] name[303,307] ([307,308] name[308,312] )[312,313] ;[313,314] }[315,316] const[317,322] name[323,327] =[328,329] [[330,331] ][331,332] ;[332,333] name[334,339] ([339,340] name[340,344] )[344,345] ;[345,346] name[347,353] ([353,354] name[354,358] )[358,359] ;[359,360] name[361,366] ([366,367] name[367,371] )[371,372] ;[372,373] name[374,381] .[381,382] name[382,385] ([385,386] name[386,389] .[389,390] name[390,394] ([394,395] )[395,396] ,[396,397] name[398,402] .[402,403] name[403,407] ([407,408] )[408,409] )[409,410] ;[410,411] end=412
```

## parses: tree

```
Program[0,412] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,9] name="log"
      init: ArrayExpression[12,14]
  body[1]: FunctionDeclaration[16,97]
    id: Identifier[25,30] name="twice"
    params: Identifier[31,35] name="list"
    body: BlockStatement[37,97]
      body[0]: VariableDeclaration[40,60] kind="const"
        declarations: VariableDeclarator[46,59]
          id: Identifier[46,50] name="size"
          init: Literal[53,59] value=123456 raw="123456"
      body[1]: ExpressionStatement[62,77]
        expression: CallExpression[62,76]
          callee: MemberExpression[62,70]
            object: Identifier[62,65] name="log"
            property: Identifier[66,70] name="push"
          arguments: Identifier[71,75] name="size"
      body[2]: ExpressionStatement[79,95]
        expression: CallExpression[79,94]
          callee: MemberExpression[79,88]
            object: Identifier[79,83] name="list"
            property: Identifier[84,88] name="push"
          arguments: Identifier[89,93] name="size"
  body[2]: FunctionDeclaration[98,198]
    id: Identifier[107,113] name="longer"
    params: Identifier[114,118] name="list"
    body: BlockStatement[120,198]
      body[0]: VariableDeclaration[123,161] kind="const"
        declarations: VariableDeclarator[129,160]
          id: Identifier[129,133] name="size"
          init: Literal[136,160] value="a much longer constant" raw="\"a much longer constant\""
      body[1]: ExpressionStatement[163,178]
        expression: CallExpression[163,177]
          callee: MemberExpression[163,171]
            object: Identifier[163,166] name="log"
            property: Identifier[167,171] name="push"
          arguments: Identifier[172,176] name="size"
      body[2]: ExpressionStatement[180,196]
        expression: CallExpression[180,195]
          callee: MemberExpression[180,189]
            object: Identifier[180,184] name="list"
            property: Identifier[185,189] name="push"
          arguments: Identifier[190,194] name="size"
  body[3]: FunctionDeclaration[199,316]
    id: Identifier[208,213] name="often"
    params: Identifier[214,218] name="list"
    body: BlockStatement[220,316]
      body[0]: VariableDeclaration[223,243] kind="const"
        declarations: VariableDeclarator[229,242]
          id: Identifier[229,233] name="size"
          init: Literal[236,242] value=123456 raw="123456"
      body[1]: ExpressionStatement[245,260]
        expression: CallExpression[245,259]
          callee: MemberExpression[245,253]
            object: Identifier[245,248] name="log"
            property: Identifier[249,253] name="push"
          arguments: Identifier[254,258] name="size"
      body[2]: ExpressionStatement[262,278]
        expression: CallExpression[262,277]
          callee: MemberExpression[262,271]
            object: Identifier[262,266] name="list"
            property: Identifier[267,271] name="push"
          arguments: Identifier[272,276] name="size"
      body[3]: ExpressionStatement[280,296]
        expression: CallExpression[280,295]
          callee: MemberExpression[280,289]
            object: Identifier[280,284] name="list"
            property: Identifier[285,289] name="push"
          arguments: Identifier[290,294] name="size"
      body[4]: ExpressionStatement[298,314]
        expression: CallExpression[298,313]
          callee: MemberExpression[298,307]
            object: Identifier[298,302] name="list"
            property: Identifier[303,307] name="push"
          arguments: Identifier[308,312] name="size"
  body[4]: VariableDeclaration[317,333] kind="const"
    declarations: VariableDeclarator[323,332]
      id: Identifier[323,327] name="list"
      init: ArrayExpression[330,332]
  body[5]: ExpressionStatement[334,346]
    expression: CallExpression[334,345]
      callee: Identifier[334,339] name="twice"
      arguments: Identifier[340,344] name="list"
  body[6]: ExpressionStatement[347,360]
    expression: CallExpression[347,359]
      callee: Identifier[347,353] name="longer"
      arguments: Identifier[354,358] name="list"
  body[7]: ExpressionStatement[361,373]
    expression: CallExpression[361,372]
      callee: Identifier[361,366] name="often"
      arguments: Identifier[367,371] name="list"
  body[8]: ExpressionStatement[374,411]
    expression: CallExpression[374,410]
      callee: MemberExpression[374,385]
        object: Identifier[374,381] name="console"
        property: Identifier[382,385] name="log"
      arguments[0]: CallExpression[386,396]
        callee: MemberExpression[386,394]
          object: Identifier[386,389] name="log"
          property: Identifier[390,394] name="join"
      arguments[1]: CallExpression[398,409]
        callee: MemberExpression[398,407]
          object: Identifier[398,402] name="list"
          property: Identifier[403,407] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];
function twice(list) {
  const size = 123456;
  log.push(size);
  list.push(size);
}
function longer(list) {
  const size = "a much longer constant";
  log.push(size);
  list.push(size);
}
function often(list) {
  const size = 123456;
  log.push(size);
  list.push(size);
  list.push(size);
  list.push(size);
}
const list = [];
twice(list);
longer(list);
often(list);
console.log(log.join(), list.join());
```

## prints {"mode":"minify"}: code

```
const log=[];function twice(list){const size=123456;log.push(size);list.push(size)}function longer(list){const size="a much longer constant";log.push(size);list.push(size)}function often(list){const size=123456;log.push(size);list.push(size);list.push(size);list.push(size)}const list=[];twice(list);longer(list);often(list);console.log(log.join(),list.join());
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
let s=[],i=[];s.push(123456),i.push(123456);{let o="a much longer constant";s.push(o),i.push(o)}s.push(123456),i.push(123456),i.push(123456),i.push(123456),console.log(s.join(),i.join());
```

## prints {"mode":"copy"}: code

```
const log = [];
function twice(list) {
	const size = 123456;
	log.push(size);
	list.push(size);
}
function longer(list) {
	const size = "a much longer constant";
	log.push(size);
	list.push(size);
}
function often(list) {
	const size = 123456;
	log.push(size);
	list.push(size);
	list.push(size);
	list.push(size);
}
const list = [];
twice(list);
longer(list);
often(list);
console.log(log.join(), list.join());

```
