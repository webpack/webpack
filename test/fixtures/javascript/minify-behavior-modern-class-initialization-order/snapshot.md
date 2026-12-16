## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] [[15,16] ][16,17] ;[17,18] function[19,27] name[28,31] ([31,32] name[32,37] )[37,38] {[39,40] name[41,47] .[47,48] name[48,52] ([52,53] string[53,59|54,58]="key:" +/-[60,61] name[62,67] )[67,68] ;[68,69] return[70,76] name[77,82] ;[82,83] }[84,85] class[86,91] name[92,96] {[97,98] name[100,111] ([111,112] )[112,113] {[114,115] name[116,122] .[122,123] name[123,127] ([127,128] string[128,134|129,133]="base" )[134,135] ;[135,136] this[137,141] .[141,142] name[142,147] =[148,149] num[150,151] ;[151,152] }[153,154] }[155,156] function[157,165] name[166,174] ([174,175] )[175,176] {[177,178] name[179,185] .[185,186] name[186,190] ([190,191] string[191,200|192,199]="extends" )[200,201] ;[201,202] return[203,209] name[210,214] ;[214,215] }[216,217] class[218,223] name[224,229] extends[230,237] name[238,246] ([246,247] )[247,248] {[249,250] [[252,253] name[253,256] ([256,257] string[257,264|258,263]="field" )[264,265] ][265,266] =[267,268] ([269,270] name[270,276] .[276,277] name[277,281] ([281,282] string[282,298|283,297]="instance field" )[298,299] ,[299,300] num[301,302] )[302,303] ;[303,304] privateId[306,313|307,313]="secret" =[314,315] ([316,317] name[317,323] .[323,324] name[324,328] ([328,329] string[329,344|330,343]="private field" )[344,345] ,[345,346] num[347,348] )[348,349] ;[349,350] name[352,358] [[359,360] name[360,363] ([363,364] string[364,377|365,376]="staticField" )[377,378] ][378,379] =[380,381] ([382,383] name[383,389] .[389,390] name[390,394] ([394,395] string[395,409|396,408]="static field" )[409,410] ,[410,411] num[412,413] )[413,414] ;[414,415] name[417,423] {[424,425] name[426,432] .[432,433] name[433,437] ([437,438] string[438,452|439,451]="static block" )[452,453] ;[453,454] }[455,456] name[458,469] ([469,470] )[470,471] {[472,473] name[476,482] .[482,483] name[483,487] ([487,488] string[488,502|489,501]="before super" )[502,503] ;[503,504] super[507,512] ([512,513] )[513,514] ;[514,515] name[518,524] .[524,525] name[525,529] ([529,530] string[530,544|531,543]="after super:" +/-[545,546] this[547,551] .[551,552] privateId[552,559|553,559]="secret" )[559,560] ;[560,561] }[563,564] [[566,567] name[567,570] ([570,571] string[571,577|572,576]="read" )[577,578] ][578,579] ([579,580] )[580,581] {[582,583] return[584,590] this[591,595] .[595,596] privateId[596,603|597,603]="secret" +/-[604,605] this[606,610] .[610,611] name[611,616] +/-[617,618] this[619,623] .[623,624] name[624,629] ;[629,630] }[631,632] }[633,634] name[635,642] .[642,643] name[643,646] ([646,647] name[647,653] .[653,654] name[654,658] ([658,659] string[659,662|660,661]="|" )[662,663] )[663,664] ;[664,665] name[666,672] .[672,673] name[673,679] =[680,681] num[682,683] ;[683,684] const[685,690] name[691,696] =[697,698] new[699,702] name[703,708] ([708,709] )[709,710] ;[710,711] name[712,719] .[719,720] name[720,723] ([723,724] name[724,729] .[729,730] name[730,734] ([734,735] )[735,736] ,[736,737] name[738,743] .[743,744] name[744,755] ,[755,756] name[757,763] .[763,764] name[764,768] ([768,769] string[769,772|770,771]="|" )[772,773] )[773,774] ;[774,775] end=776
```

## parses: tree

```
Program[0,776] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="const"
    declarations: VariableDeclarator[6,17]
      id: Identifier[6,12] name="events"
      init: ArrayExpression[15,17]
  body[1]: FunctionDeclaration[19,85]
    id: Identifier[28,31] name="key"
    params: Identifier[32,37] name="value"
    body: BlockStatement[39,85]
      body[0]: ExpressionStatement[41,69]
        expression: CallExpression[41,68]
          callee: MemberExpression[41,52]
            object: Identifier[41,47] name="events"
            property: Identifier[48,52] name="push"
          arguments: BinaryExpression[53,67] operator="+"
            left: Literal[53,59] value="key:" raw="\"key:\""
            right: Identifier[62,67] name="value"
      body[1]: ReturnStatement[70,83]
        argument: Identifier[77,82] name="value"
  body[2]: ClassDeclaration[86,156]
    id: Identifier[92,96] name="Base"
    body: ClassBody[97,156]
      body: MethodDefinition[100,154] kind="constructor"
        key: Identifier[100,111] name="constructor"
        value: FunctionExpression[111,154]
          body: BlockStatement[114,154]
            body[0]: ExpressionStatement[116,136]
              expression: CallExpression[116,135]
                callee: MemberExpression[116,127]
                  object: Identifier[116,122] name="events"
                  property: Identifier[123,127] name="push"
                arguments: Literal[128,134] value="base" raw="\"base\""
            body[1]: ExpressionStatement[137,152]
              expression: AssignmentExpression[137,151] operator="="
                left: MemberExpression[137,147]
                  object: ThisExpression[137,141]
                  property: Identifier[142,147] name="value"
                right: Literal[150,151] value=1 raw="1"
  body[3]: FunctionDeclaration[157,217]
    id: Identifier[166,174] name="heritage"
    body: BlockStatement[177,217]
      body[0]: ExpressionStatement[179,202]
        expression: CallExpression[179,201]
          callee: MemberExpression[179,190]
            object: Identifier[179,185] name="events"
            property: Identifier[186,190] name="push"
          arguments: Literal[191,200] value="extends" raw="\"extends\""
      body[1]: ReturnStatement[203,215]
        argument: Identifier[210,214] name="Base"
  body[4]: ClassDeclaration[218,634]
    id: Identifier[224,229] name="Value"
    superClass: CallExpression[238,248]
      callee: Identifier[238,246] name="heritage"
    body: ClassBody[249,634]
      body[0]: PropertyDefinition[252,304] computed
        key: CallExpression[253,265]
          callee: Identifier[253,256] name="key"
          arguments: Literal[257,264] value="field" raw="\"field\""
        value: SequenceExpression[270,302]
          expressions[0]: CallExpression[270,299]
            callee: MemberExpression[270,281]
              object: Identifier[270,276] name="events"
              property: Identifier[277,281] name="push"
            arguments: Literal[282,298] value="instance field" raw="\"instance field\""
          expressions[1]: Literal[301,302] value=2 raw="2"
      body[1]: PropertyDefinition[306,350]
        key: PrivateIdentifier[306,313] name="secret"
        value: SequenceExpression[317,348]
          expressions[0]: CallExpression[317,345]
            callee: MemberExpression[317,328]
              object: Identifier[317,323] name="events"
              property: Identifier[324,328] name="push"
            arguments: Literal[329,344] value="private field" raw="\"private field\""
          expressions[1]: Literal[347,348] value=3 raw="3"
      body[2]: PropertyDefinition[352,415] computed static
        key: CallExpression[360,378]
          callee: Identifier[360,363] name="key"
          arguments: Literal[364,377] value="staticField" raw="\"staticField\""
        value: SequenceExpression[383,413]
          expressions[0]: CallExpression[383,410]
            callee: MemberExpression[383,394]
              object: Identifier[383,389] name="events"
              property: Identifier[390,394] name="push"
            arguments: Literal[395,409] value="static field" raw="\"static field\""
          expressions[1]: Literal[412,413] value=4 raw="4"
      body[3]: StaticBlock[417,456]
        body: ExpressionStatement[426,454]
          expression: CallExpression[426,453]
            callee: MemberExpression[426,437]
              object: Identifier[426,432] name="events"
              property: Identifier[433,437] name="push"
            arguments: Literal[438,452] value="static block" raw="\"static block\""
      body[4]: MethodDefinition[458,564] kind="constructor"
        key: Identifier[458,469] name="constructor"
        value: FunctionExpression[469,564]
          body: BlockStatement[472,564]
            body[0]: ExpressionStatement[476,504]
              expression: CallExpression[476,503]
                callee: MemberExpression[476,487]
                  object: Identifier[476,482] name="events"
                  property: Identifier[483,487] name="push"
                arguments: Literal[488,502] value="before super" raw="\"before super\""
            body[1]: ExpressionStatement[507,515]
              expression: CallExpression[507,514]
                callee: Super[507,512]
            body[2]: ExpressionStatement[518,561]
              expression: CallExpression[518,560]
                callee: MemberExpression[518,529]
                  object: Identifier[518,524] name="events"
                  property: Identifier[525,529] name="push"
                arguments: BinaryExpression[530,559] operator="+"
                  left: Literal[530,544] value="after super:" raw="\"after super:\""
                  right: MemberExpression[547,559]
                    object: ThisExpression[547,551]
                    property: PrivateIdentifier[552,559] name="secret"
      body[5]: MethodDefinition[566,632] computed kind="method"
        key: CallExpression[567,578]
          callee: Identifier[567,570] name="key"
          arguments: Literal[571,577] value="read" raw="\"read\""
        value: FunctionExpression[579,632]
          body: BlockStatement[582,632]
            body: ReturnStatement[584,630]
              argument: BinaryExpression[591,629] operator="+"
                left: BinaryExpression[591,616] operator="+"
                  left: MemberExpression[591,603]
                    object: ThisExpression[591,595]
                    property: PrivateIdentifier[596,603] name="secret"
                  right: MemberExpression[606,616]
                    object: ThisExpression[606,610]
                    property: Identifier[611,616] name="field"
                right: MemberExpression[619,629]
                  object: ThisExpression[619,623]
                  property: Identifier[624,629] name="value"
  body[5]: ExpressionStatement[635,665]
    expression: CallExpression[635,664]
      callee: MemberExpression[635,646]
        object: Identifier[635,642] name="console"
        property: Identifier[643,646] name="log"
      arguments: CallExpression[647,663]
        callee: MemberExpression[647,658]
          object: Identifier[647,653] name="events"
          property: Identifier[654,658] name="join"
        arguments: Literal[659,662] value="|" raw="\"|\""
  body[6]: ExpressionStatement[666,684]
    expression: AssignmentExpression[666,683] operator="="
      left: MemberExpression[666,679]
        object: Identifier[666,672] name="events"
        property: Identifier[673,679] name="length"
      right: Literal[682,683] value=0 raw="0"
  body[7]: VariableDeclaration[685,711] kind="const"
    declarations: VariableDeclarator[691,710]
      id: Identifier[691,696] name="value"
      init: NewExpression[699,710]
        callee: Identifier[703,708] name="Value"
  body[8]: ExpressionStatement[712,775]
    expression: CallExpression[712,774]
      callee: MemberExpression[712,723]
        object: Identifier[712,719] name="console"
        property: Identifier[720,723] name="log"
      arguments[0]: CallExpression[724,736]
        callee: MemberExpression[724,734]
          object: Identifier[724,729] name="value"
          property: Identifier[730,734] name="read"
      arguments[1]: MemberExpression[738,755]
        object: Identifier[738,743] name="Value"
        property: Identifier[744,755] name="staticField"
      arguments[2]: CallExpression[757,773]
        callee: MemberExpression[757,768]
          object: Identifier[757,763] name="events"
          property: Identifier[764,768] name="join"
        arguments: Literal[769,772] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
const events = [];
function key(value) {
  events.push("key:" + value);
  return value;
}
class Base {
  constructor() {
    events.push("base");
    this.value = 1;
  }
}
function heritage() {
  events.push("extends");
  return Base;
}
class Value extends(heritage()){
  [key("field")]=(events.push("instance field"), 2);
  #secret=(events.push("private field"), 3);
  static [key("staticField")]=(events.push("static field"), 4);
  static {
    events.push("static block");
  }
  constructor() {
    events.push("before super");
    super();
    events.push("after super:" + this.#secret);
  }
  [key("read")]() {
    return this.#secret + this.field + this.value;
  }
}
console.log(events.join("|"));
events.length = 0;
const value = new Value();
console.log(value.read(), Value.staticField, events.join("|"));
```

## prints {"mode":"minify"}: code

```
const events=[];function key(value){events.push("key:"+value);return value}class Base{constructor(){events.push("base");this.value=1}}function heritage(){events.push("extends");return Base}class Value extends(heritage()){[key("field")]=(events.push("instance field"),2);#secret=(events.push("private field"),3);static[key("staticField")]=(events.push("static field"),4);static{events.push("static block")}constructor(){events.push("before super");super();events.push("after super:"+this.#secret)}[key("read")](){return this.#secret+this.field+this.value}}console.log(events.join("|"));events.length=0;const value=new Value;console.log(value.read(),Value.staticField,events.join("|"));
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
const events=[];function key(value){events.push("key:"+value);return value}class Base{constructor(){events.push("base");this.value=1}}function heritage(){events.push("extends");return Base}class Value extends(heritage()){[key("field")]=(events.push("instance field"),2);#secret=(events.push("private field"),3);static[key("staticField")]=(events.push("static field"),4);static{events.push("static block")}constructor(){events.push("before super");super();events.push("after super:"+this.#secret)}[key("read")](){return this.#secret+this.field+this.value}}console.log(events.join("|"));events.length=0;const value=new Value;console.log(value.read(),Value.staticField,events.join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
const events=[];function key(value){return events.push("key:"+value),value}class Base{constructor(){events.push("base"),this.value=1}}function heritage(){return events.push("extends"),Base}class Value extends(heritage()){[key("field")]=(events.push("instance field"),2);#secret=(events.push("private field"),3);static[key("staticField")]=(events.push("static field"),4);static{events.push("static block")}constructor(){events.push("before super"),super(),events.push("after super:"+this.#secret)}[key("read")](){return this.#secret+this.field+this.value}}console.log(events.join("|")),events.length=0;const value=new Value;console.log(value.read(),Value.staticField,events.join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
let e=[];function s(value){return e.push("key:"+value),value}class t{constructor(){e.push("base"),this.value=1}}class n extends(e.push("extends"),t){[s("field")]=(e.push("instance field"),2);#e=(e.push("private field"),3);static[s("staticField")]=(e.push("static field"),4);static{e.push("static block")}constructor(){e.push("before super"),super(),e.push("after super:"+this.#e)}[s("read")](){return this.#e+this.field+this.value}}console.log(e.join("|")),e.length=0,console.log((new n).read(),n.staticField,e.join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
const events=[];function key(value){return events.push("key:"+value),value}class Base{constructor(){events.push("base"),this.value=1}}function heritage(){return events.push("extends"),Base}class Value extends(heritage()){[key("field")]=(events.push("instance field"),2);#secret=(events.push("private field"),3);static[key("staticField")]=(events.push("static field"),4);static{events.push("static block")}constructor(){events.push("before super"),super(),events.push("after super:"+this.#secret)}[key("read")](){return this.#secret+this.field+this.value}}console.log(events.join("|")),events.length=0;const value=new Value;console.log(value.read(),Value.staticField,events.join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
const events=[]
function key(value){events.push("key:"+value)
return value}class Base{constructor(){events.push("base")
this.value=1}}function heritage(){events.push("extends")
return Base}class Value extends(heritage()){[key("field")]=(events.push("instance field"),2)
#e=(events.push("private field"),3)
static[key("staticField")]=(events.push("static field"),4)
static{events.push("static block")}constructor(){events.push("before super")
super()
events.push("after super:"+this.#e)}[key("read")](){return this.#e+this.field+this.value}}console.log(events.join("|"))
events.length=0
const value=new Value
console.log(value.read(),Value.staticField,events.join("|"))

```

## prints {"mode":"copy"}: code

```
const events = [];
function key(value) { events.push("key:" + value); return value; }
class Base {
	constructor() { events.push("base"); this.value = 1; }
}
function heritage() { events.push("extends"); return Base; }
class Value extends heritage() {
	[key("field")] = (events.push("instance field"), 2);
	#secret = (events.push("private field"), 3);
	static [key("staticField")] = (events.push("static field"), 4);
	static { events.push("static block"); }
	constructor() {
		events.push("before super");
		super();
		events.push("after super:" + this.#secret);
	}
	[key("read")]() { return this.#secret + this.field + this.value; }
}
console.log(events.join("|"));
events.length = 0;
const value = new Value();
console.log(value.read(), Value.staticField, events.join("|"));

```
