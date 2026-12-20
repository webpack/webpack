## tokenizes: tokens

```
comment[0,72|2,72|0,2]// comment[73,140|75,140|73,75]// const[141,146] name[147,149] =[150,151] ([152,153] name[153,154] )[154,155] =>[156,158] name[159,160] ;[160,161] const[162,167] name[168,172] =[173,174] function[175,183] ([184,185] name[185,186] )[186,187] {[188,189] return[191,197] name[198,199] ;[199,200] }[201,202] ;[202,203] const[204,209] name[210,214] =[215,216] ([217,218] )[218,219] =>[220,222] num[223,224] ;[224,225] name[226,233] .[233,234] name[234,237] ([237,238] name[238,240] ([240,241] num[241,242] )[242,243] ,[243,244] name[245,247] ([247,248] num[248,249] ,[249,250] num[251,252] )[252,253] ,[253,254] name[255,259] ([259,260] string[260,263|261,262]="a" )[263,264] ,[264,265] name[266,270] ([270,271] )[271,272] ,[272,273] name[274,278] ([278,279] string[279,287|280,286]="unused" )[287,288] )[288,289] ;[289,290] try[291,294] {[295,296] name[298,303] ([303,304] num[304,305] )[305,306] ;[306,307] }[308,309] catch[310,315] ([316,317] name[317,318] )[318,319] {[320,321] name[323,330] .[330,331] name[331,334] ([334,335] string[335,346|336,345]="dead zone" )[346,347] ;[347,348] }[349,350] const[351,356] name[357,362] =[363,364] ([365,366] name[366,367] )[367,368] =>[369,371] name[372,373] ;[373,374] name[375,382] .[382,383] name[383,386] ([386,387] name[387,392] ([392,393] num[393,394] )[394,395] )[395,396] ;[396,397] function[398,406] name[407,412] ([412,413] )[413,414] {[415,416] return[418,424] name[425,431] ([431,432] num[432,433] )[433,434] ;[434,435] }[436,437] const[438,443] name[444,450] =[451,452] ([453,454] name[454,455] )[455,456] =>[457,459] name[460,461] ;[461,462] name[463,470] .[470,471] name[471,474] ([474,475] name[475,480] ([480,481] )[481,482] )[482,483] ;[483,484] name[485,488] name[489,493] =[494,495] ([496,497] name[497,498] )[498,499] =>[500,502] name[503,504] ;[504,505] name[506,513] .[513,514] name[514,517] ([517,518] name[518,522] ([522,523] num[523,524] ,[524,525] name[526,533] .[533,534] name[534,537] ([537,538] string[538,544|539,543]="runs" )[544,545] )[545,546] )[546,547] ;[547,548] switch[549,555] ([556,557] num[557,558] )[558,559] {[560,561] case[563,567] num[568,569] :[569,570] const[573,578] name[579,586] =[587,588] ([589,590] name[590,591] )[591,592] =>[593,595] name[596,597] ;[597,598] case[600,604] num[605,606] :[606,607] try[610,613] {[614,615] name[619,626] .[626,627] name[627,630] ([630,631] name[631,638] ([638,639] num[639,640] )[640,641] )[641,642] ;[642,643] }[646,647] catch[648,653] ([654,655] name[655,656] )[656,657] {[658,659] name[663,670] .[670,671] name[671,674] ([674,675] string[675,684|676,683]="skipped" )[684,685] ;[685,686] }[689,690] }[691,692] end=693
```

## parses: tree

```
Program[0,693] sourceType="module"
  body[0]: VariableDeclaration[141,161] kind="const"
    declarations: VariableDeclarator[147,160]
      id: Identifier[147,149] name="id"
      init: ArrowFunctionExpression[152,160] expression
        params: Identifier[153,154] name="x"
        body: Identifier[159,160] name="x"
  body[1]: VariableDeclaration[162,203] kind="const"
    declarations: VariableDeclarator[168,202]
      id: Identifier[168,172] name="same"
      init: FunctionExpression[175,202]
        params: Identifier[185,186] name="x"
        body: BlockStatement[188,202]
          body: ReturnStatement[191,200]
            argument: Identifier[198,199] name="x"
  body[2]: VariableDeclaration[204,225] kind="const"
    declarations: VariableDeclarator[210,224]
      id: Identifier[210,214] name="five"
      init: ArrowFunctionExpression[217,224] expression
        body: Literal[223,224] value=5 raw="5"
  body[3]: ExpressionStatement[226,290]
    expression: CallExpression[226,289]
      callee: MemberExpression[226,237]
        object: Identifier[226,233] name="console"
        property: Identifier[234,237] name="log"
      arguments[0]: CallExpression[238,243]
        callee: Identifier[238,240] name="id"
        arguments: Literal[241,242] value=1 raw="1"
      arguments[1]: CallExpression[245,253]
        callee: Identifier[245,247] name="id"
        arguments[0]: Literal[248,249] value=2 raw="2"
        arguments[1]: Literal[251,252] value=3 raw="3"
      arguments[2]: CallExpression[255,264]
        callee: Identifier[255,259] name="same"
        arguments: Literal[260,263] value="a" raw="\"a\""
      arguments[3]: CallExpression[266,272]
        callee: Identifier[266,270] name="five"
      arguments[4]: CallExpression[274,288]
        callee: Identifier[274,278] name="five"
        arguments: Literal[279,287] value="unused" raw="\"unused\""
  body[4]: TryStatement[291,350]
    block: BlockStatement[295,309]
      body: ExpressionStatement[298,307]
        expression: CallExpression[298,306]
          callee: Identifier[298,303] name="early"
          arguments: Literal[304,305] value=1 raw="1"
    handler: CatchClause[310,350]
      param: Identifier[317,318] name="e"
      body: BlockStatement[320,350]
        body: ExpressionStatement[323,348]
          expression: CallExpression[323,347]
            callee: MemberExpression[323,334]
              object: Identifier[323,330] name="console"
              property: Identifier[331,334] name="log"
            arguments: Literal[335,346] value="dead zone" raw="\"dead zone\""
  body[5]: VariableDeclaration[351,374] kind="const"
    declarations: VariableDeclarator[357,373]
      id: Identifier[357,362] name="early"
      init: ArrowFunctionExpression[365,373] expression
        params: Identifier[366,367] name="x"
        body: Identifier[372,373] name="x"
  body[6]: ExpressionStatement[375,397]
    expression: CallExpression[375,396]
      callee: MemberExpression[375,386]
        object: Identifier[375,382] name="console"
        property: Identifier[383,386] name="log"
      arguments: CallExpression[387,395]
        callee: Identifier[387,392] name="early"
        arguments: Literal[393,394] value=2 raw="2"
  body[7]: FunctionDeclaration[398,437]
    id: Identifier[407,412] name="later"
    body: BlockStatement[415,437]
      body: ReturnStatement[418,435]
        argument: CallExpression[425,434]
          callee: Identifier[425,431] name="nested"
          arguments: Literal[432,433] value=3 raw="3"
  body[8]: VariableDeclaration[438,462] kind="const"
    declarations: VariableDeclarator[444,461]
      id: Identifier[444,450] name="nested"
      init: ArrowFunctionExpression[453,461] expression
        params: Identifier[454,455] name="x"
        body: Identifier[460,461] name="x"
  body[9]: ExpressionStatement[463,484]
    expression: CallExpression[463,483]
      callee: MemberExpression[463,474]
        object: Identifier[463,470] name="console"
        property: Identifier[471,474] name="log"
      arguments: CallExpression[475,482]
        callee: Identifier[475,480] name="later"
  body[10]: VariableDeclaration[485,505] kind="let"
    declarations: VariableDeclarator[489,504]
      id: Identifier[489,493] name="kept"
      init: ArrowFunctionExpression[496,504] expression
        params: Identifier[497,498] name="x"
        body: Identifier[503,504] name="x"
  body[11]: ExpressionStatement[506,548]
    expression: CallExpression[506,547]
      callee: MemberExpression[506,517]
        object: Identifier[506,513] name="console"
        property: Identifier[514,517] name="log"
      arguments: CallExpression[518,546]
        callee: Identifier[518,522] name="kept"
        arguments[0]: Literal[523,524] value=4 raw="4"
        arguments[1]: CallExpression[526,545]
          callee: MemberExpression[526,537]
            object: Identifier[526,533] name="console"
            property: Identifier[534,537] name="log"
          arguments: Literal[538,544] value="runs" raw="\"runs\""
  body[12]: SwitchStatement[549,692]
    discriminant: Literal[557,558] value=1 raw="1"
    cases[0]: SwitchCase[563,598]
      test: Literal[568,569] value=0 raw="0"
      consequent: VariableDeclaration[573,598] kind="const"
        declarations: VariableDeclarator[579,597]
          id: Identifier[579,586] name="skipped"
          init: ArrowFunctionExpression[589,597] expression
            params: Identifier[590,591] name="x"
            body: Identifier[596,597] name="x"
    cases[1]: SwitchCase[600,690]
      test: Literal[605,606] value=1 raw="1"
      consequent: TryStatement[610,690]
        block: BlockStatement[614,647]
          body: ExpressionStatement[619,643]
            expression: CallExpression[619,642]
              callee: MemberExpression[619,630]
                object: Identifier[619,626] name="console"
                property: Identifier[627,630] name="log"
              arguments: CallExpression[631,641]
                callee: Identifier[631,638] name="skipped"
                arguments: Literal[639,640] value=5 raw="5"
        handler: CatchClause[648,690]
          param: Identifier[655,656] name="e"
          body: BlockStatement[658,690]
            body: ExpressionStatement[663,686]
              expression: CallExpression[663,685]
                callee: MemberExpression[663,674]
                  object: Identifier[663,670] name="console"
                  property: Identifier[671,674] name="log"
                arguments: Literal[675,684] value="skipped" raw="\"skipped\""
```

## prints {"mode":"beautify"}: code

```
const id = (x) => x;
const same = function (x) {
  return x;
};
const five = () => 5;
console.log(id(1), id(2, 3), same("a"), five(), five("unused"));
try {
  early(1);
} catch (e) {
  console.log("dead zone");
}
const early = (x) => x;
console.log(early(2));
function later() {
  return nested(3);
}
const nested = (x) => x;
console.log(later());
let kept = (x) => x;
console.log(kept(4, console.log("runs")));
switch (1) {
  case 0:
  const skipped = (x) => x;
  case 1:
  try {
    console.log(skipped(5));
  } catch (e) {
    console.log("skipped");
  }
}
```

## prints {"mode":"minify"}: code

```
const id=x=>x;const same=function(x){return x};const five=()=>5;console.log(id(1),id(2,3),same("a"),five(),five("unused"));try{early(1)}catch(e){console.log("dead zone")}const early=x=>x;console.log(early(2));function later(){return nested(3)}const nested=x=>x;console.log(later());let kept=x=>x;console.log(kept(4,console.log("runs")));switch(1){case 0:const skipped=x=>x;case 1:try{console.log(skipped(5))}catch(e){console.log("skipped")}}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(1,2,"a",5,5);try{early(1)}catch(e){console.log("dead zone")}let early=x=>x;console.log(2);let nested=x=>x;console.log(nested(3)),console.log((console.log("runs"),4));switch(1){case 0:let skipped=x=>x;case 1:try{console.log(skipped(5))}catch(e){console.log("skipped")}}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const id=x=>x,same=function(x){return x},five=()=>5;console.log(id(1),id(2),same("a"),five(),five());try{early(1)}catch(e){console.log("dead zone")}const early=x=>x;console.log(early(2));function later(){return nested(3)}const nested=x=>x;console.log(later());let kept=x=>x;console.log(kept(4,console.log("runs")));switch(1){case 0:let skipped=x=>x;case 1:try{console.log(skipped(5))}catch(e){console.log("skipped")}}
```

## prints {"mode":"copy"}: code

```
// A `let` or `const` set to a function returning a literal or its first
// parameter prints each call after its declarator as that literal.
const id = (x) => x;
const same = function (x) {
	return x;
};
const five = () => 5;
console.log(id(1), id(2, 3), same("a"), five(), five("unused"));
try {
	early(1);
} catch (e) {
	console.log("dead zone");
}
const early = (x) => x;
console.log(early(2));
function later() {
	return nested(3);
}
const nested = (x) => x;
console.log(later());
let kept = (x) => x;
console.log(kept(4, console.log("runs")));
switch (1) {
	case 0:
		const skipped = (x) => x;
	case 1:
		try {
			console.log(skipped(5));
		} catch (e) {
			console.log("skipped");
		}
}

```
