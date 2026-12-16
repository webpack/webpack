## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] [[15,16] ][16,17] ;[17,18] class[19,24] name[25,29] {[30,31] name[33,44] ([44,45] name[45,50] )[50,51] {[52,53] name[54,60] .[60,61] name[61,65] ([65,66] string[66,73|67,72]="base:" +/-[74,75] name[76,81] )[81,82] ;[82,83] this[84,88] .[88,89] name[89,94] =[95,96] name[97,102] ;[102,103] }[104,105] }[106,107] class[108,113] name[114,126] extends[127,134] name[135,139] {[140,141] name[142,153] ([153,154] )[154,155] {[156,157] return[158,164] {[165,166] name[167,172] :[172,173] num[174,175] }[176,177] ;[177,178] }[179,180] }[181,182] class[183,188] name[189,204] extends[205,212] name[213,217] {[218,219] name[220,231] ([231,232] )[232,233] {[234,235] return[236,242] num[243,244] ;[244,245] }[246,247] }[248,249] class[250,255] name[256,268] extends[269,276] name[277,281] {[282,283] name[284,295] ([295,296] )[296,297] {[298,299] return[300,306] name[307,316] ;[316,317] }[318,319] }[320,321] class[322,327] name[328,333] extends[334,341] name[342,346] {[347,348] name[350,361] ([361,362] )[362,363] {[364,365] super[368,373] ([373,374] num[374,375] )[375,376] ;[376,377] try[380,383] {[384,385] super[386,391] ([391,392] num[392,393] )[393,394] ;[394,395] }[396,397] catch[398,403] ([404,405] name[405,410] )[410,411] {[412,413] name[414,420] .[420,421] name[421,425] ([425,426] name[426,431] .[431,432] name[432,436] )[436,437] ;[437,438] }[439,440] }[442,443] }[444,445] name[446,453] .[453,454] name[454,457] ([457,458] new[458,461] name[462,474] ([474,475] )[475,476] .[476,477] name[477,482] ,[482,483] new[484,487] name[488,493] ([493,494] )[494,495] .[495,496] name[496,501] )[501,502] ;[502,503] for[504,507] ([508,509] const[509,514] name[515,524] name[525,527] [[528,529] name[529,544] ,[544,545] name[546,558] ][558,559] )[559,560] {[561,562] try[564,567] {[568,569] new[570,573] name[574,583] ([583,584] )[584,585] ;[585,586] }[587,588] catch[589,594] ([595,596] name[596,601] )[601,602] {[603,604] name[605,612] .[612,613] name[613,616] ([616,617] name[617,622] .[622,623] name[623,627] )[627,628] ;[628,629] }[630,631] }[632,633] function[634,642] name[643,649] ([649,650] )[650,651] {[652,653] this[654,658] .[658,659] name[659,668] =[669,670] new[671,674] .[674,675] name[675,681] ==/!=/===/!==[682,685] name[686,695] ;[695,696] }[697,698] function[699,707] name[708,717] ([717,718] )[718,719] {[720,721] }[721,722] const[723,728] name[729,735] =[736,737] name[738,745] .[745,746] name[746,755] ([755,756] name[756,762] ,[762,763] [[764,765] ][765,766] ,[766,767] name[768,777] )[777,778] ;[778,779] name[780,787] .[787,788] name[788,791] ([791,792] name[792,798] .[798,799] name[799,808] ,[808,809] name[810,816] instanceof[817,827] name[828,837] ,[837,838] name[839,845] instanceof[846,856] name[857,863] ,[863,864] name[865,871] .[871,872] name[872,876] ([876,877] string[877,880|878,879]="|" )[880,881] )[881,882] ;[882,883] end=884
```

## parses: tree

```
Program[0,884] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="const"
    declarations: VariableDeclarator[6,17]
      id: Identifier[6,12] name="events"
      init: ArrayExpression[15,17]
  body[1]: ClassDeclaration[19,107]
    id: Identifier[25,29] name="Base"
    body: ClassBody[30,107]
      body: MethodDefinition[33,105] kind="constructor"
        key: Identifier[33,44] name="constructor"
        value: FunctionExpression[44,105]
          params: Identifier[45,50] name="value"
          body: BlockStatement[52,105]
            body[0]: ExpressionStatement[54,83]
              expression: CallExpression[54,82]
                callee: MemberExpression[54,65]
                  object: Identifier[54,60] name="events"
                  property: Identifier[61,65] name="push"
                arguments: BinaryExpression[66,81] operator="+"
                  left: Literal[66,73] value="base:" raw="\"base:\""
                  right: Identifier[76,81] name="value"
            body[1]: ExpressionStatement[84,103]
              expression: AssignmentExpression[84,102] operator="="
                left: MemberExpression[84,94]
                  object: ThisExpression[84,88]
                  property: Identifier[89,94] name="value"
                right: Identifier[97,102] name="value"
  body[2]: ClassDeclaration[108,182]
    id: Identifier[114,126] name="ObjectResult"
    superClass: Identifier[135,139] name="Base"
    body: ClassBody[140,182]
      body: MethodDefinition[142,180] kind="constructor"
        key: Identifier[142,153] name="constructor"
        value: FunctionExpression[153,180]
          body: BlockStatement[156,180]
            body: ReturnStatement[158,178]
              argument: ObjectExpression[165,177]
                properties: Property[167,175] kind="init"
                  key: Identifier[167,172] name="value"
                  value: Literal[174,175] value=7 raw="7"
  body[3]: ClassDeclaration[183,249]
    id: Identifier[189,204] name="PrimitiveResult"
    superClass: Identifier[213,217] name="Base"
    body: ClassBody[218,249]
      body: MethodDefinition[220,247] kind="constructor"
        key: Identifier[220,231] name="constructor"
        value: FunctionExpression[231,247]
          body: BlockStatement[234,247]
            body: ReturnStatement[236,245]
              argument: Literal[243,244] value=1 raw="1"
  body[4]: ClassDeclaration[250,321]
    id: Identifier[256,268] name="MissingSuper"
    superClass: Identifier[277,281] name="Base"
    body: ClassBody[282,321]
      body: MethodDefinition[284,319] kind="constructor"
        key: Identifier[284,295] name="constructor"
        value: FunctionExpression[295,319]
          body: BlockStatement[298,319]
            body: ReturnStatement[300,317]
              argument: Identifier[307,316] name="undefined"
  body[5]: ClassDeclaration[322,445]
    id: Identifier[328,333] name="Twice"
    superClass: Identifier[342,346] name="Base"
    body: ClassBody[347,445]
      body: MethodDefinition[350,443] kind="constructor"
        key: Identifier[350,361] name="constructor"
        value: FunctionExpression[361,443]
          body: BlockStatement[364,443]
            body[0]: ExpressionStatement[368,377]
              expression: CallExpression[368,376]
                callee: Super[368,373]
                arguments: Literal[374,375] value=2 raw="2"
            body[1]: TryStatement[380,440]
              block: BlockStatement[384,397]
                body: ExpressionStatement[386,395]
                  expression: CallExpression[386,394]
                    callee: Super[386,391]
                    arguments: Literal[392,393] value=3 raw="3"
              handler: CatchClause[398,440]
                param: Identifier[405,410] name="error"
                body: BlockStatement[412,440]
                  body: ExpressionStatement[414,438]
                    expression: CallExpression[414,437]
                      callee: MemberExpression[414,425]
                        object: Identifier[414,420] name="events"
                        property: Identifier[421,425] name="push"
                      arguments: MemberExpression[426,436]
                        object: Identifier[426,431] name="error"
                        property: Identifier[432,436] name="name"
  body[6]: ExpressionStatement[446,503]
    expression: CallExpression[446,502]
      callee: MemberExpression[446,457]
        object: Identifier[446,453] name="console"
        property: Identifier[454,457] name="log"
      arguments[0]: MemberExpression[458,482]
        object: NewExpression[458,476]
          callee: Identifier[462,474] name="ObjectResult"
        property: Identifier[477,482] name="value"
      arguments[1]: MemberExpression[484,501]
        object: NewExpression[484,495]
          callee: Identifier[488,493] name="Twice"
        property: Identifier[496,501] name="value"
  body[7]: ForOfStatement[504,633]
    left: VariableDeclaration[509,524] kind="const"
      declarations: VariableDeclarator[515,524]
        id: Identifier[515,524] name="Construct"
    right: ArrayExpression[528,559]
      elements[0]: Identifier[529,544] name="PrimitiveResult"
      elements[1]: Identifier[546,558] name="MissingSuper"
    body: BlockStatement[561,633]
      body: TryStatement[564,631]
        block: BlockStatement[568,588]
          body: ExpressionStatement[570,586]
            expression: NewExpression[570,585]
              callee: Identifier[574,583] name="Construct"
        handler: CatchClause[589,631]
          param: Identifier[596,601] name="error"
          body: BlockStatement[603,631]
            body: ExpressionStatement[605,629]
              expression: CallExpression[605,628]
                callee: MemberExpression[605,616]
                  object: Identifier[605,612] name="console"
                  property: Identifier[613,616] name="log"
                arguments: MemberExpression[617,627]
                  object: Identifier[617,622] name="error"
                  property: Identifier[623,627] name="name"
  body[8]: FunctionDeclaration[634,698]
    id: Identifier[643,649] name="Target"
    body: BlockStatement[652,698]
      body: ExpressionStatement[654,696]
        expression: AssignmentExpression[654,695] operator="="
          left: MemberExpression[654,668]
            object: ThisExpression[654,658]
            property: Identifier[659,668] name="alternate"
          right: BinaryExpression[671,695] operator="==="
            left: MetaProperty[671,681]
              meta: Identifier[671,674] name="new"
              property: Identifier[675,681] name="target"
            right: Identifier[686,695] name="Alternate"
  body[9]: FunctionDeclaration[699,722]
    id: Identifier[708,717] name="Alternate"
    body: BlockStatement[720,722]
  body[10]: VariableDeclaration[723,779] kind="const"
    declarations: VariableDeclarator[729,778]
      id: Identifier[729,735] name="result"
      init: CallExpression[738,778]
        callee: MemberExpression[738,755]
          object: Identifier[738,745] name="Reflect"
          property: Identifier[746,755] name="construct"
        arguments[0]: Identifier[756,762] name="Target"
        arguments[1]: ArrayExpression[764,766]
        arguments[2]: Identifier[768,777] name="Alternate"
  body[11]: ExpressionStatement[780,883]
    expression: CallExpression[780,882]
      callee: MemberExpression[780,791]
        object: Identifier[780,787] name="console"
        property: Identifier[788,791] name="log"
      arguments[0]: MemberExpression[792,808]
        object: Identifier[792,798] name="result"
        property: Identifier[799,808] name="alternate"
      arguments[1]: BinaryExpression[810,837] operator="instanceof"
        left: Identifier[810,816] name="result"
        right: Identifier[828,837] name="Alternate"
      arguments[2]: BinaryExpression[839,863] operator="instanceof"
        left: Identifier[839,845] name="result"
        right: Identifier[857,863] name="Target"
      arguments[3]: CallExpression[865,881]
        callee: MemberExpression[865,876]
          object: Identifier[865,871] name="events"
          property: Identifier[872,876] name="join"
        arguments: Literal[877,880] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
const events = [];
class Base {
  constructor(value) {
    events.push("base:" + value);
    this.value = value;
  }
}
class ObjectResult extends Base {
  constructor() {
    return { value: 7 };
  }
}
class PrimitiveResult extends Base {
  constructor() {
    return 1;
  }
}
class MissingSuper extends Base {
  constructor() {
    return undefined;
  }
}
class Twice extends Base {
  constructor() {
    super(2);
    try {
      super(3);
    } catch (error) {
      events.push(error.name);
    }
  }
}
console.log((new ObjectResult()).value, (new Twice()).value);
for (const Construct of [PrimitiveResult, MissingSuper]) {
  try {
    new Construct();
  } catch (error) {
    console.log(error.name);
  }
}
function Target() {
  this.alternate = new.target === Alternate;
}
function Alternate() {}
const result = Reflect.construct(Target, [], Alternate);
console.log(
  result.alternate,
  result instanceof Alternate,
  result instanceof Target,
  events.join("|")
);
```

## prints {"mode":"minify"}: code

```
const events=[];class Base{constructor(value){events.push("base:"+value);this.value=value}}class ObjectResult extends Base{constructor(){return{value:7}}}class PrimitiveResult extends Base{constructor(){return 1}}class MissingSuper extends Base{constructor(){return undefined}}class Twice extends Base{constructor(){super(2);try{super(3)}catch(error){events.push(error.name)}}}console.log((new ObjectResult).value,(new Twice).value);for(const Construct of[PrimitiveResult,MissingSuper]){try{new Construct}catch(error){console.log(error.name)}}function Target(){this.alternate=new.target===Alternate}function Alternate(){}const result=Reflect.construct(Target,[],Alternate);console.log(result.alternate,result instanceof Alternate,result instanceof Target,events.join("|"));
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
const events=[];class Base{constructor(value){events.push("base:"+value);this.value=value}}class ObjectResult extends Base{constructor(){return{value:7}}}class PrimitiveResult extends Base{constructor(){return 1}}class MissingSuper extends Base{constructor(){return undefined}}class Twice extends Base{constructor(){super(2);try{super(3)}catch(error){events.push(error.name)}}}console.log((new ObjectResult).value,(new Twice).value);for(const Construct of[PrimitiveResult,MissingSuper]){try{new Construct}catch(error){console.log(error.name)}}function Target(){this.alternate=new.target===Alternate}function Alternate(){}const result=Reflect.construct(Target,[],Alternate);console.log(result.alternate,result instanceof Alternate,result instanceof Target,events.join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
const events=[];class Base{constructor(value){events.push("base:"+value),this.value=value}}class ObjectResult extends Base{constructor(){return{value:7}}}class PrimitiveResult extends Base{constructor(){return 1}}class MissingSuper extends Base{constructor(){}}class Twice extends Base{constructor(){super(2);try{super(3)}catch(error){events.push(error.name)}}}console.log((new ObjectResult).value,(new Twice).value);for(let Construct of[PrimitiveResult,MissingSuper])try{new Construct}catch(error){console.log(error.name)}function Target(){this.alternate=new.target===Alternate}function Alternate(){}const result=Reflect.construct(Target,[],Alternate);console.log(result.alternate,result instanceof Alternate,result instanceof Target,events.join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
let e=[];class t{constructor(value){e.push("base:"+value),this.value=value}}class s extends t{constructor(){return{value:7}}}class r extends t{constructor(){return 1}}class n extends t{constructor(){}}class c extends t{constructor(){super(2);try{super(3)}catch(t){e.push(t.name)}}}console.log((new s).value,(new c).value);for(let e of[r,n])try{new e}catch(e){console.log(e.name)}function a(){this.alternate=new.target===o}function o(){}let u=Reflect.construct(a,[],o);console.log(u.alternate,u instanceof o,u instanceof a,e.join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
const events=[];class Base{constructor(value){events.push("base:"+value),this.value=value}}class ObjectResult extends Base{constructor(){return{value:7}}}class PrimitiveResult extends Base{constructor(){return 1}}class MissingSuper extends Base{constructor(){}}class Twice extends Base{constructor(){super(2);try{super(3)}catch(error){events.push(error.name)}}}console.log((new ObjectResult).value,(new Twice).value);for(let Construct of[PrimitiveResult,MissingSuper])try{new Construct}catch(error){console.log(error.name)}function Target(){this.alternate=new.target===Alternate}function Alternate(){}const result=Reflect.construct(Target,[],Alternate);console.log(result.alternate,result instanceof Alternate,result instanceof Target,events.join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
const events=[]
class Base{constructor(value){events.push("base:"+value)
this.value=value}}class ObjectResult extends Base{constructor(){return{value:7}}}class PrimitiveResult extends Base{constructor(){return 1}}class MissingSuper extends Base{constructor(){}}class Twice extends Base{constructor(){super(2)
try{super(3)}catch(e){events.push(e.name)}}}console.log((new ObjectResult).value,(new Twice).value)
for(let e of[PrimitiveResult,MissingSuper])try{new e}catch(e){console.log(e.name)}function Target(){this.alternate=new.target===Alternate}function Alternate(){}const result=Reflect.construct(Target,[],Alternate)
console.log(result.alternate,result instanceof Alternate,result instanceof Target,events.join("|"))

```

## prints {"mode":"copy"}: code

```
const events = [];
class Base {
	constructor(value) { events.push("base:" + value); this.value = value; }
}
class ObjectResult extends Base { constructor() { return { value: 7 }; } }
class PrimitiveResult extends Base { constructor() { return 1; } }
class MissingSuper extends Base { constructor() { return undefined; } }
class Twice extends Base {
	constructor() {
		super(2);
		try { super(3); } catch (error) { events.push(error.name); }
	}
}
console.log(new ObjectResult().value, new Twice().value);
for (const Construct of [PrimitiveResult, MissingSuper]) {
	try { new Construct(); } catch (error) { console.log(error.name); }
}
function Target() { this.alternate = new.target === Alternate; }
function Alternate() {}
const result = Reflect.construct(Target, [], Alternate);
console.log(result.alternate, result instanceof Alternate, result instanceof Target, events.join("|"));

```
