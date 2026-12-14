## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] [[15,16] ][16,17] ;[17,18] const[19,24] name[25,29] =[30,31] {[32,33] name[35,38] name[39,44] ([44,45] )[45,46] {[47,48] name[49,55] .[55,56] name[56,60] ([60,61] string[61,67|62,66]="get:" +/-[68,69] this[70,74] .[74,75] name[75,78] )[78,79] ;[79,80] return[81,87] this[88,92] .[92,93] name[93,97] ;[97,98] }[99,100] ,[100,101] name[103,106] name[107,112] ([112,113] name[113,118] )[118,119] {[120,121] name[122,128] .[128,129] name[129,133] ([133,134] string[134,140|135,139]="set:" +/-[141,142] this[143,147] .[147,148] name[148,151] )[151,152] ;[152,153] this[154,158] .[158,159] name[159,163] =[164,165] name[166,171] ;[171,172] }[173,174] ,[174,175] name[177,181] ([181,182] )[182,183] {[184,185] return[186,192] this[193,197] .[197,198] name[198,203] ;[203,204] }[205,206] }[207,208] ;[208,209] const[210,215] name[216,222] =[223,224] {[225,226] name[228,237] :[237,238] name[239,243] ,[243,244] name[246,249] :[249,250] string[251,259|252,258]="object" ,[259,260] name[262,266] :[266,267] num[268,269] ,[269,270] name[272,276] ([276,277] )[277,278] {[279,280] return[281,287] ([288,289] ([289,290] )[290,291] =>[292,294] super[295,300] .[300,301] name[301,305] ([305,306] )[306,307] )[307,308] ([308,309] )[309,310] ;[310,311] }[312,313] ,[313,314] name[316,321] ([321,322] name[322,327] )[327,328] {[329,330] ([331,332] ([332,333] )[333,334] =>[335,337] {[338,339] super[340,345] .[345,346] name[346,351] =[352,353] name[354,359] ;[359,360] }[361,362] )[362,363] ([363,364] )[364,365] ;[365,366] }[367,368] }[369,370] ;[370,371] const[372,377] name[378,383] =[384,385] {[386,387] name[388,397] :[397,398] name[399,403] ,[403,404] name[405,408] :[408,409] string[410,417|411,416]="other" ,[417,418] name[419,423] :[423,424] num[425,426] }[427,428] ;[428,429] name[430,437] .[437,438] name[438,441] ([441,442] name[442,448] .[448,449] name[449,453] ([453,454] )[454,455] ,[455,456] name[457,463] .[463,464] name[464,468] .[468,469] name[469,473] ([473,474] name[474,479] )[479,480] )[480,481] ;[481,482] name[483,489] .[489,490] name[490,495] .[495,496] name[496,500] ([500,501] name[501,506] ,[506,507] num[508,509] )[509,510] ;[510,511] name[512,519] .[519,520] name[520,523] ([523,524] name[524,529] .[529,530] name[530,534] ,[534,535] name[536,542] .[542,543] name[543,547] ,[547,548] name[549,555] .[555,556] name[556,560] ([560,561] string[561,564|562,563]="|" )[564,565] )[565,566] ;[566,567] class[568,573] name[574,580] {[581,582] privateId[584,590|585,590]="value" =[591,592] num[593,594] ;[594,595] name[597,601] ([601,602] )[602,603] {[604,605] return[606,612] ([613,614] )[614,615] =>[616,618] this[619,623] .[623,624] privateId[624,630|625,630]="value" ;[630,631] }[632,633] name[635,638] ([638,639] name[639,644] )[644,645] {[646,647] return[648,654] privateId[655,661|656,661]="value" in[662,664] name[665,670] ;[670,671] }[672,673] }[674,675] const[676,681] name[682,688] =[689,690] new[691,694] name[695,701] ([701,702] )[702,703] ;[703,704] const[705,710] name[711,715] =[716,717] name[718,724] .[724,725] name[725,729] ([729,730] )[730,731] ;[731,732] name[733,740] .[740,741] name[741,744] ([744,745] name[745,749] .[749,750] name[750,754] ([754,755] {[755,756] }[756,757] )[757,758] ,[758,759] name[760,766] .[766,767] name[767,770] ([770,771] name[771,777] )[777,778] ,[778,779] name[780,786] .[786,787] name[787,790] ([790,791] {[791,792] }[792,793] )[793,794] ,[794,795] name[796,802] .[802,803] name[803,806] ([806,807] new[807,810] name[811,816] ([816,817] name[817,823] ,[823,824] {[825,826] }[826,827] )[827,828] )[828,829] )[829,830] ;[830,831] try[832,835] {[836,837] name[838,844] .[844,845] name[845,854] .[854,855] name[855,859] .[859,860] name[860,864] ([864,865] {[865,866] }[866,867] )[867,868] ([868,869] )[869,870] }[871,872] catch[873,878] ([879,880] name[880,885] )[885,886] {[887,888] name[889,896] .[896,897] name[897,900] ([900,901] name[901,906] .[906,907] name[907,911] )[911,912] ;[912,913] }[914,915] end=916
```

## parses: tree

```
Program[0,916] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="const"
    declarations: VariableDeclarator[6,17]
      id: Identifier[6,12] name="events"
      init: ArrayExpression[15,17]
  body[1]: VariableDeclaration[19,209] kind="const"
    declarations: VariableDeclarator[25,208]
      id: Identifier[25,29] name="base"
      init: ObjectExpression[32,208]
        properties[0]: Property[35,100] kind="get"
          key: Identifier[39,44] name="value"
          value: FunctionExpression[44,100]
            body: BlockStatement[47,100]
              body[0]: ExpressionStatement[49,80]
                expression: CallExpression[49,79]
                  callee: MemberExpression[49,60]
                    object: Identifier[49,55] name="events"
                    property: Identifier[56,60] name="push"
                  arguments: BinaryExpression[61,78] operator="+"
                    left: Literal[61,67] value="get:" raw="\"get:\""
                    right: MemberExpression[70,78]
                      object: ThisExpression[70,74]
                      property: Identifier[75,78] name="tag"
              body[1]: ReturnStatement[81,98]
                argument: MemberExpression[88,97]
                  object: ThisExpression[88,92]
                  property: Identifier[93,97] name="data"
        properties[1]: Property[103,174] kind="set"
          key: Identifier[107,112] name="value"
          value: FunctionExpression[112,174]
            params: Identifier[113,118] name="value"
            body: BlockStatement[120,174]
              body[0]: ExpressionStatement[122,153]
                expression: CallExpression[122,152]
                  callee: MemberExpression[122,133]
                    object: Identifier[122,128] name="events"
                    property: Identifier[129,133] name="push"
                  arguments: BinaryExpression[134,151] operator="+"
                    left: Literal[134,140] value="set:" raw="\"set:\""
                    right: MemberExpression[143,151]
                      object: ThisExpression[143,147]
                      property: Identifier[148,151] name="tag"
              body[1]: ExpressionStatement[154,172]
                expression: AssignmentExpression[154,171] operator="="
                  left: MemberExpression[154,163]
                    object: ThisExpression[154,158]
                    property: Identifier[159,163] name="data"
                  right: Identifier[166,171] name="value"
        properties[2]: Property[177,206] method kind="init"
          key: Identifier[177,181] name="read"
          value: FunctionExpression[181,206]
            body: BlockStatement[184,206]
              body: ReturnStatement[186,204]
                argument: MemberExpression[193,203]
                  object: ThisExpression[193,197]
                  property: Identifier[198,203] name="value"
  body[2]: VariableDeclaration[210,371] kind="const"
    declarations: VariableDeclarator[216,370]
      id: Identifier[216,222] name="object"
      init: ObjectExpression[225,370]
        properties[0]: Property[228,243] kind="init"
          key: Identifier[228,237] name="__proto__"
          value: Identifier[239,243] name="base"
        properties[1]: Property[246,259] kind="init"
          key: Identifier[246,249] name="tag"
          value: Literal[251,259] value="object" raw="\"object\""
        properties[2]: Property[262,269] kind="init"
          key: Identifier[262,266] name="data"
          value: Literal[268,269] value=2 raw="2"
        properties[3]: Property[272,313] method kind="init"
          key: Identifier[272,276] name="read"
          value: FunctionExpression[276,313]
            body: BlockStatement[279,313]
              body: ReturnStatement[281,311]
                argument: CallExpression[288,310]
                  callee: ArrowFunctionExpression[289,307] expression
                    body: CallExpression[295,307]
                      callee: MemberExpression[295,305]
                        object: Super[295,300]
                        property: Identifier[301,305] name="read"
        properties[4]: Property[316,368] method kind="init"
          key: Identifier[316,321] name="write"
          value: FunctionExpression[321,368]
            params: Identifier[322,327] name="value"
            body: BlockStatement[329,368]
              body: ExpressionStatement[331,366]
                expression: CallExpression[331,365]
                  callee: ArrowFunctionExpression[332,362]
                    body: BlockStatement[338,362]
                      body: ExpressionStatement[340,360]
                        expression: AssignmentExpression[340,359] operator="="
                          left: MemberExpression[340,351]
                            object: Super[340,345]
                            property: Identifier[346,351] name="value"
                          right: Identifier[354,359] name="value"
  body[3]: VariableDeclaration[372,429] kind="const"
    declarations: VariableDeclarator[378,428]
      id: Identifier[378,383] name="other"
      init: ObjectExpression[386,428]
        properties[0]: Property[388,403] kind="init"
          key: Identifier[388,397] name="__proto__"
          value: Identifier[399,403] name="base"
        properties[1]: Property[405,417] kind="init"
          key: Identifier[405,408] name="tag"
          value: Literal[410,417] value="other" raw="\"other\""
        properties[2]: Property[419,426] kind="init"
          key: Identifier[419,423] name="data"
          value: Literal[425,426] value=4 raw="4"
  body[4]: ExpressionStatement[430,482]
    expression: CallExpression[430,481]
      callee: MemberExpression[430,441]
        object: Identifier[430,437] name="console"
        property: Identifier[438,441] name="log"
      arguments[0]: CallExpression[442,455]
        callee: MemberExpression[442,453]
          object: Identifier[442,448] name="object"
          property: Identifier[449,453] name="read"
      arguments[1]: CallExpression[457,480]
        callee: MemberExpression[457,473]
          object: MemberExpression[457,468]
            object: Identifier[457,463] name="object"
            property: Identifier[464,468] name="read"
          property: Identifier[469,473] name="call"
        arguments: Identifier[474,479] name="other"
  body[5]: ExpressionStatement[483,511]
    expression: CallExpression[483,510]
      callee: MemberExpression[483,500]
        object: MemberExpression[483,495]
          object: Identifier[483,489] name="object"
          property: Identifier[490,495] name="write"
        property: Identifier[496,500] name="call"
      arguments[0]: Identifier[501,506] name="other"
      arguments[1]: Literal[508,509] value=6 raw="6"
  body[6]: ExpressionStatement[512,567]
    expression: CallExpression[512,566]
      callee: MemberExpression[512,523]
        object: Identifier[512,519] name="console"
        property: Identifier[520,523] name="log"
      arguments[0]: MemberExpression[524,534]
        object: Identifier[524,529] name="other"
        property: Identifier[530,534] name="data"
      arguments[1]: MemberExpression[536,547]
        object: Identifier[536,542] name="object"
        property: Identifier[543,547] name="data"
      arguments[2]: CallExpression[549,565]
        callee: MemberExpression[549,560]
          object: Identifier[549,555] name="events"
          property: Identifier[556,560] name="join"
        arguments: Literal[561,564] value="|" raw="\"|\""
  body[7]: ClassDeclaration[568,675]
    id: Identifier[574,580] name="Secret"
    body: ClassBody[581,675]
      body[0]: PropertyDefinition[584,595]
        key: PrivateIdentifier[584,590] name="value"
        value: Literal[593,594] value=7 raw="7"
      body[1]: MethodDefinition[597,633] kind="method"
        key: Identifier[597,601] name="read"
        value: FunctionExpression[601,633]
          body: BlockStatement[604,633]
            body: ReturnStatement[606,631]
              argument: ArrowFunctionExpression[613,630] expression
                body: MemberExpression[619,630]
                  object: ThisExpression[619,623]
                  property: PrivateIdentifier[624,630] name="value"
      body[2]: MethodDefinition[635,673] kind="method"
        key: Identifier[635,638] name="has"
        value: FunctionExpression[638,673]
          params: Identifier[639,644] name="value"
          body: BlockStatement[646,673]
            body: ReturnStatement[648,671]
              argument: BinaryExpression[655,670] operator="in"
                left: PrivateIdentifier[655,661] name="value"
                right: Identifier[665,670] name="value"
  body[8]: VariableDeclaration[676,704] kind="const"
    declarations: VariableDeclarator[682,703]
      id: Identifier[682,688] name="secret"
      init: NewExpression[691,703]
        callee: Identifier[695,701] name="Secret"
  body[9]: VariableDeclaration[705,732] kind="const"
    declarations: VariableDeclarator[711,731]
      id: Identifier[711,715] name="read"
      init: CallExpression[718,731]
        callee: MemberExpression[718,729]
          object: Identifier[718,724] name="secret"
          property: Identifier[725,729] name="read"
  body[10]: ExpressionStatement[733,831]
    expression: CallExpression[733,830]
      callee: MemberExpression[733,744]
        object: Identifier[733,740] name="console"
        property: Identifier[741,744] name="log"
      arguments[0]: CallExpression[745,758]
        callee: MemberExpression[745,754]
          object: Identifier[745,749] name="read"
          property: Identifier[750,754] name="call"
        arguments: ObjectExpression[755,757]
      arguments[1]: CallExpression[760,778]
        callee: MemberExpression[760,770]
          object: Identifier[760,766] name="secret"
          property: Identifier[767,770] name="has"
        arguments: Identifier[771,777] name="secret"
      arguments[2]: CallExpression[780,794]
        callee: MemberExpression[780,790]
          object: Identifier[780,786] name="secret"
          property: Identifier[787,790] name="has"
        arguments: ObjectExpression[791,793]
      arguments[3]: CallExpression[796,829]
        callee: MemberExpression[796,806]
          object: Identifier[796,802] name="secret"
          property: Identifier[803,806] name="has"
        arguments: NewExpression[807,828]
          callee: Identifier[811,816] name="Proxy"
          arguments[0]: Identifier[817,823] name="secret"
          arguments[1]: ObjectExpression[825,827]
  body[11]: TryStatement[832,915]
    block: BlockStatement[836,872]
      body: ExpressionStatement[838,870]
        expression: CallExpression[838,870]
          callee: CallExpression[838,868]
            callee: MemberExpression[838,864]
              object: MemberExpression[838,859]
                object: MemberExpression[838,854]
                  object: Identifier[838,844] name="Secret"
                  property: Identifier[845,854] name="prototype"
                property: Identifier[855,859] name="read"
              property: Identifier[860,864] name="call"
            arguments: ObjectExpression[865,867]
    handler: CatchClause[873,915]
      param: Identifier[880,885] name="error"
      body: BlockStatement[887,915]
        body: ExpressionStatement[889,913]
          expression: CallExpression[889,912]
            callee: MemberExpression[889,900]
              object: Identifier[889,896] name="console"
              property: Identifier[897,900] name="log"
            arguments: MemberExpression[901,911]
              object: Identifier[901,906] name="error"
              property: Identifier[907,911] name="name"
```

## prints {"mode":"beautify"}: code

```
const events = [];
const base =
  {
    get value() {
      events.push("get:" + this.tag);
      return this.data;
    },
    set value(value) {
      events.push("set:" + this.tag);
      this.data = value;
    },
    read() {
      return this.value;
    }
  };
const object =
  {
    __proto__: base,
    tag: "object",
    data: 2,
    read() {
      return (() => super.read())();
    },
    write(value) {
      (
        () => {
          super.value = value;
        }
      )();
    }
  };
const other = { __proto__: base, tag: "other", data: 4 };
console.log(object.read(), object.read.call(other));
object.write.call(other, 6);
console.log(other.data, object.data, events.join("|"));
class Secret {
  #value=7;
  read() {
    return () => this.#value;
  }
  has(value) {
    return #value in value;
  }
}
const secret = new Secret;
const read = secret.read();
console.log(
  read.call({}),
  secret.has(secret),
  secret.has({}),
  secret.has(new Proxy(secret, {}))
);
try {
  Secret.prototype.read.call({})();
} catch (error) {
  console.log(error.name);
}
```

## prints {"mode":"minify"}: code

```
const events=[];const base={get value(){events.push("get:"+this.tag);return this.data},set value(value){events.push("set:"+this.tag);this.data=value},read(){return this.value}};const object={__proto__:base,tag:"object",data:2,read(){return(()=>super.read())()},write(value){(()=>{super.value=value})()}};const other={__proto__:base,tag:"other",data:4};console.log(object.read(),object.read.call(other));object.write.call(other,6);console.log(other.data,object.data,events.join("|"));class Secret{#value=7;read(){return()=>this.#value}has(value){return#value in value}}const secret=new Secret;const read=secret.read();console.log(read.call({}),secret.has(secret),secret.has({}),secret.has(new Proxy(secret,{})));try{Secret.prototype.read.call({})()}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
const events=[];const base={get value(){events.push("get:"+this.tag);return this.data},set value(value){events.push("set:"+this.tag);this.data=value},read(){return this.value}};const object={__proto__:base,tag:"object",data:2,read(){return(()=>super.read())()},write(value){(()=>{super.value=value})()}};const other={__proto__:base,tag:"other",data:4};console.log(object.read(),object.read.call(other));object.write.call(other,6);console.log(other.data,object.data,events.join("|"));class Secret{#value=7;read(){return()=>this.#value}has(value){return#value in value}}const secret=new Secret;const read=secret.read();console.log(read.call({}),secret.has(secret),secret.has({}),secret.has(new Proxy(secret,{})));try{Secret.prototype.read.call({})()}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
const events=[],base={get value(){return events.push("get:"+this.tag),this.data},set value(value){events.push("set:"+this.tag),this.data=value},read(){return this.value}},object={__proto__:base,tag:"object",data:2,read(){return super.read()},write(value){super.value=value}},other={__proto__:base,tag:"other",data:4};console.log(object.read(),object.read.call(other)),object.write.call(other,6),console.log(other.data,object.data,events.join("|"));class Secret{#value=7;read(){return()=>this.#value}has(value){return#value in value}}const secret=new Secret,read=secret.read();console.log(read.call({}),secret.has(secret),secret.has({}),secret.has(new Proxy(secret,{})));try{Secret.prototype.read.call({})()}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
let e=[],t={get value(){return e.push("get:"+this.tag),this.data},set value(t){e.push("set:"+this.tag),this.data=t},read(){return this.value}},a={__proto__:t,tag:"object",data:2,read(){return super.read()},write(e){super.value=e}},r={__proto__:t,tag:"other",data:4};console.log(a.read(),a.read.call(r)),a.write.call(r,6),console.log(r.data,a.data,e.join("|"));class s{#e=7;read(){return()=>this.#e}has(e){return#e in e}}let o=new s,c=o.read();console.log(c.call({}),o.has(o),o.has({}),o.has(new Proxy(o,{})));try{s.prototype.read.call({})()}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
const events=[],base={get value(){return events.push("get:"+this.tag),this.data},set value(value){events.push("set:"+this.tag),this.data=value},read(){return this.value}},object={__proto__:base,tag:"object",data:2,read(){return super.read()},write(value){super.value=value}},other={__proto__:base,tag:"other",data:4};console.log(object.read(),object.read.call(other)),object.write.call(other,6),console.log(other.data,object.data,events.join("|"));class Secret{#value=7;read(){return()=>this.#value}has(value){return#value in value}}const secret=new Secret,read=secret.read();console.log(read.call({}),secret.has(secret),secret.has({}),secret.has(new Proxy(secret,{})));try{Secret.prototype.read.call({})()}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
const events=[],base={get value(){events.push("get:"+this.tag)
return this.data},set value(e){events.push("set:"+this.tag)
this.data=e},read(){return this.value}},object={__proto__:base,tag:"object",data:2,read(){return super.read()},write(e){super.value=e}},other={__proto__:base,tag:"other",data:4}
console.log(object.read(),object.read.call(other))
object.write.call(other,6)
console.log(other.data,object.data,events.join("|"))
class Secret{#e=7
read(){return()=>this.#e}has(e){return#e in e}}const secret=new Secret,read=secret.read()
console.log(read.call({}),secret.has(secret),secret.has({}),secret.has(new Proxy(secret,{})))
try{Secret.prototype.read.call({})()}catch(e){console.log(e.name)}
```

## prints {"mode":"copy"}: code

```
const events = [];
const base = {
	get value() { events.push("get:" + this.tag); return this.data; },
	set value(value) { events.push("set:" + this.tag); this.data = value; },
	read() { return this.value; }
};
const object = {
	__proto__: base,
	tag: "object",
	data: 2,
	read() { return (() => super.read())(); },
	write(value) { (() => { super.value = value; })(); }
};
const other = { __proto__: base, tag: "other", data: 4 };
console.log(object.read(), object.read.call(other));
object.write.call(other, 6);
console.log(other.data, object.data, events.join("|"));
class Secret {
	#value = 7;
	read() { return () => this.#value; }
	has(value) { return #value in value; }
}
const secret = new Secret();
const read = secret.read();
console.log(read.call({}), secret.has(secret), secret.has({}), secret.has(new Proxy(secret, {})));
try { Secret.prototype.read.call({})() } catch (error) { console.log(error.name); }

```
