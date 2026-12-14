## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] [[15,16] ][16,17] ;[17,18] const[19,24] name[25,31] =[32,33] name[34,40] ([40,41] string[41,48|42,47]="entry" )[48,49] ;[49,50] const[51,56] name[57,63] =[64,65] {[66,67] name[69,74] :[74,75] num[76,77] ,[77,78] name[80,83] name[84,90] ([90,91] )[91,92] {[93,94] name[95,101] .[101,102] name[102,106] ([106,107] string[107,115|108,114]="getter" )[115,116] ;[116,117] delete[118,124] this[125,129] .[129,130] name[130,135] ;[135,136] return[137,143] num[144,145] ;[145,146] }[147,148] ,[148,149] name[151,156] :[156,157] num[158,159] ,[159,160] [[162,163] name[163,169] ][169,170] :[170,171] num[172,173] }[174,175] ;[175,176] const[177,182] name[183,189] =[190,191] new[192,195] name[196,201] ([201,202] name[202,208] ,[208,209] {[210,211] name[213,220] ([220,221] name[221,226] )[226,227] {[228,229] name[230,236] .[236,237] name[237,241] ([241,242] string[242,248|243,247]="keys" )[248,249] ;[249,250] return[251,257] name[258,265] .[265,266] name[266,273] ([273,274] name[274,279] )[279,280] ;[280,281] }[282,283] ,[283,284] name[286,310] ([310,311] name[311,316] ,[316,317] name[318,321] )[321,322] {[323,324] name[325,331] .[331,332] name[332,336] ([336,337] string[337,350|338,349]="descriptor:" +/-[351,352] name[353,359] ([359,360] name[360,363] )[363,364] )[364,365] ;[365,366] return[367,373] name[374,381] .[381,382] name[382,406] ([406,407] name[407,412] ,[412,413] name[414,417] )[417,418] ;[418,419] }[420,421] ,[421,422] name[424,427] ([427,428] name[428,433] ,[433,434] name[435,438] ,[438,439] name[440,448] )[448,449] {[450,451] name[452,458] .[458,459] name[459,463] ([463,464] string[464,470|465,469]="get:" +/-[471,472] name[473,479] ([479,480] name[480,483] )[483,484] )[484,485] ;[485,486] return[487,493] name[494,501] .[501,502] name[502,505] ([505,506] name[506,511] ,[511,512] name[513,516] ,[516,517] name[518,526] )[526,527] ;[527,528] }[529,530] }[531,532] )[532,533] ;[533,534] const[535,540] {[541,542] name[543,548] ,[548,549] ...[550,553] name[553,557] }[558,559] =[560,561] name[562,568] ;[568,569] name[570,577] .[577,578] name[578,581] ([581,582] name[582,587] ,[587,588] name[589,595] .[595,596] name[596,600] ([600,601] name[601,605] )[605,606] .[606,607] name[607,611] ([611,612] string[612,615|613,614]="|" )[615,616] ,[616,617] name[618,622] [[622,623] name[623,629] ][629,630] ,[630,631] name[632,638] .[638,639] name[639,643] ([643,644] string[644,647|645,646]="|" )[647,648] )[648,649] ;[649,650] name[651,657] .[657,658] name[658,664] =[665,666] num[667,668] ;[668,669] name[670,676] .[676,677] name[677,682] =[683,684] num[685,686] ;[686,687] const[688,693] name[694,698] =[699,700] {[701,702] ...[703,706] name[706,712] }[713,714] ;[714,715] name[716,723] .[723,724] name[724,727] ([727,728] name[728,734] .[734,735] name[735,739] ([739,740] name[740,744] )[744,745] .[745,746] name[746,750] ([750,751] string[751,754|752,753]="|" )[754,755] ,[755,756] name[757,761] [[761,762] name[762,768] ][768,769] ,[769,770] name[771,777] .[777,778] name[778,782] ([782,783] string[783,786|784,785]="|" )[786,787] )[787,788] ;[788,789] end=790
```

## parses: tree

```
Program[0,790] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="const"
    declarations: VariableDeclarator[6,17]
      id: Identifier[6,12] name="events"
      init: ArrayExpression[15,17]
  body[1]: VariableDeclaration[19,50] kind="const"
    declarations: VariableDeclarator[25,49]
      id: Identifier[25,31] name="symbol"
      init: CallExpression[34,49]
        callee: Identifier[34,40] name="Symbol"
        arguments: Literal[41,48] value="entry" raw="\"entry\""
  body[2]: VariableDeclaration[51,176] kind="const"
    declarations: VariableDeclarator[57,175]
      id: Identifier[57,63] name="target"
      init: ObjectExpression[66,175]
        properties[0]: Property[69,77] kind="init"
          key: Identifier[69,74] name="first"
          value: Literal[76,77] value=1 raw="1"
        properties[1]: Property[80,148] kind="get"
          key: Identifier[84,90] name="second"
          value: FunctionExpression[90,148]
            body: BlockStatement[93,148]
              body[0]: ExpressionStatement[95,117]
                expression: CallExpression[95,116]
                  callee: MemberExpression[95,106]
                    object: Identifier[95,101] name="events"
                    property: Identifier[102,106] name="push"
                  arguments: Literal[107,115] value="getter" raw="\"getter\""
              body[1]: ExpressionStatement[118,136]
                expression: UnaryExpression[118,135] prefix operator="delete"
                  argument: MemberExpression[125,135]
                    object: ThisExpression[125,129]
                    property: Identifier[130,135] name="third"
              body[2]: ReturnStatement[137,146]
                argument: Literal[144,145] value=2 raw="2"
        properties[2]: Property[151,159] kind="init"
          key: Identifier[151,156] name="third"
          value: Literal[158,159] value=3 raw="3"
        properties[3]: Property[162,173] computed kind="init"
          key: Identifier[163,169] name="symbol"
          value: Literal[172,173] value=4 raw="4"
  body[3]: VariableDeclaration[177,534] kind="const"
    declarations: VariableDeclarator[183,533]
      id: Identifier[183,189] name="object"
      init: NewExpression[192,533]
        callee: Identifier[196,201] name="Proxy"
        arguments[0]: Identifier[202,208] name="target"
        arguments[1]: ObjectExpression[210,532]
          properties[0]: Property[213,283] method kind="init"
            key: Identifier[213,220] name="ownKeys"
            value: FunctionExpression[220,283]
              params: Identifier[221,226] name="value"
              body: BlockStatement[228,283]
                body[0]: ExpressionStatement[230,250]
                  expression: CallExpression[230,249]
                    callee: MemberExpression[230,241]
                      object: Identifier[230,236] name="events"
                      property: Identifier[237,241] name="push"
                    arguments: Literal[242,248] value="keys" raw="\"keys\""
                body[1]: ReturnStatement[251,281]
                  argument: CallExpression[258,280]
                    callee: MemberExpression[258,273]
                      object: Identifier[258,265] name="Reflect"
                      property: Identifier[266,273] name="ownKeys"
                    arguments: Identifier[274,279] name="value"
          properties[1]: Property[286,421] method kind="init"
            key: Identifier[286,310] name="getOwnPropertyDescriptor"
            value: FunctionExpression[310,421]
              params[0]: Identifier[311,316] name="value"
              params[1]: Identifier[318,321] name="key"
              body: BlockStatement[323,421]
                body[0]: ExpressionStatement[325,366]
                  expression: CallExpression[325,365]
                    callee: MemberExpression[325,336]
                      object: Identifier[325,331] name="events"
                      property: Identifier[332,336] name="push"
                    arguments: BinaryExpression[337,364] operator="+"
                      left: Literal[337,350] value="descriptor:" raw="\"descriptor:\""
                      right: CallExpression[353,364]
                        callee: Identifier[353,359] name="String"
                        arguments: Identifier[360,363] name="key"
                body[1]: ReturnStatement[367,419]
                  argument: CallExpression[374,418]
                    callee: MemberExpression[374,406]
                      object: Identifier[374,381] name="Reflect"
                      property: Identifier[382,406] name="getOwnPropertyDescriptor"
                    arguments[0]: Identifier[407,412] name="value"
                    arguments[1]: Identifier[414,417] name="key"
          properties[2]: Property[424,530] method kind="init"
            key: Identifier[424,427] name="get"
            value: FunctionExpression[427,530]
              params[0]: Identifier[428,433] name="value"
              params[1]: Identifier[435,438] name="key"
              params[2]: Identifier[440,448] name="receiver"
              body: BlockStatement[450,530]
                body[0]: ExpressionStatement[452,486]
                  expression: CallExpression[452,485]
                    callee: MemberExpression[452,463]
                      object: Identifier[452,458] name="events"
                      property: Identifier[459,463] name="push"
                    arguments: BinaryExpression[464,484] operator="+"
                      left: Literal[464,470] value="get:" raw="\"get:\""
                      right: CallExpression[473,484]
                        callee: Identifier[473,479] name="String"
                        arguments: Identifier[480,483] name="key"
                body[1]: ReturnStatement[487,528]
                  argument: CallExpression[494,527]
                    callee: MemberExpression[494,505]
                      object: Identifier[494,501] name="Reflect"
                      property: Identifier[502,505] name="get"
                    arguments[0]: Identifier[506,511] name="value"
                    arguments[1]: Identifier[513,516] name="key"
                    arguments[2]: Identifier[518,526] name="receiver"
  body[4]: VariableDeclaration[535,569] kind="const"
    declarations: VariableDeclarator[541,568]
      id: ObjectPattern[541,559]
        properties[0]: Property[543,548] shorthand kind="init"
          key: Identifier[543,548] name="first"
          value: Identifier[543,548] name="first"
        properties[1]: RestElement[550,557]
          argument: Identifier[553,557] name="rest"
      init: Identifier[562,568] name="object"
  body[5]: ExpressionStatement[570,650]
    expression: CallExpression[570,649]
      callee: MemberExpression[570,581]
        object: Identifier[570,577] name="console"
        property: Identifier[578,581] name="log"
      arguments[0]: Identifier[582,587] name="first"
      arguments[1]: CallExpression[589,616]
        callee: MemberExpression[589,611]
          object: CallExpression[589,606]
            callee: MemberExpression[589,600]
              object: Identifier[589,595] name="Object"
              property: Identifier[596,600] name="keys"
            arguments: Identifier[601,605] name="rest"
          property: Identifier[607,611] name="join"
        arguments: Literal[612,615] value="|" raw="\"|\""
      arguments[2]: MemberExpression[618,630] computed
        object: Identifier[618,622] name="rest"
        property: Identifier[623,629] name="symbol"
      arguments[3]: CallExpression[632,648]
        callee: MemberExpression[632,643]
          object: Identifier[632,638] name="events"
          property: Identifier[639,643] name="join"
        arguments: Literal[644,647] value="|" raw="\"|\""
  body[6]: ExpressionStatement[651,669]
    expression: AssignmentExpression[651,668] operator="="
      left: MemberExpression[651,664]
        object: Identifier[651,657] name="events"
        property: Identifier[658,664] name="length"
      right: Literal[667,668] value=0 raw="0"
  body[7]: ExpressionStatement[670,687]
    expression: AssignmentExpression[670,686] operator="="
      left: MemberExpression[670,682]
        object: Identifier[670,676] name="target"
        property: Identifier[677,682] name="third"
      right: Literal[685,686] value=3 raw="3"
  body[8]: VariableDeclaration[688,715] kind="const"
    declarations: VariableDeclarator[694,714]
      id: Identifier[694,698] name="copy"
      init: ObjectExpression[701,714]
        properties: SpreadElement[703,712]
          argument: Identifier[706,712] name="object"
  body[9]: ExpressionStatement[716,789]
    expression: CallExpression[716,788]
      callee: MemberExpression[716,727]
        object: Identifier[716,723] name="console"
        property: Identifier[724,727] name="log"
      arguments[0]: CallExpression[728,755]
        callee: MemberExpression[728,750]
          object: CallExpression[728,745]
            callee: MemberExpression[728,739]
              object: Identifier[728,734] name="Object"
              property: Identifier[735,739] name="keys"
            arguments: Identifier[740,744] name="copy"
          property: Identifier[746,750] name="join"
        arguments: Literal[751,754] value="|" raw="\"|\""
      arguments[1]: MemberExpression[757,769] computed
        object: Identifier[757,761] name="copy"
        property: Identifier[762,768] name="symbol"
      arguments[2]: CallExpression[771,787]
        callee: MemberExpression[771,782]
          object: Identifier[771,777] name="events"
          property: Identifier[778,782] name="join"
        arguments: Literal[783,786] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
const events = [];
const symbol = Symbol("entry");
const target =
  {
    first: 1,
    get second() {
      events.push("getter");
      delete this.third;
      return 2;
    },
    third: 3,
    [symbol]: 4
  };
const object =
  new Proxy(
    target,
    {
      ownKeys(value) {
        events.push("keys");
        return Reflect.ownKeys(value);
      },
      getOwnPropertyDescriptor(value, key) {
        events.push("descriptor:" + String(key));
        return Reflect.getOwnPropertyDescriptor(value, key);
      },
      get(value, key, receiver) {
        events.push("get:" + String(key));
        return Reflect.get(value, key, receiver);
      }
    }
  );
const { first, ...rest } = object;
console.log(first, Object.keys(rest).join("|"), rest[symbol], events.join("|"));
events.length = 0;
target.third = 3;
const copy = { ...object };
console.log(Object.keys(copy).join("|"), copy[symbol], events.join("|"));
```

## prints {"mode":"minify"}: code

```
const events=[];const symbol=Symbol("entry");const target={first:1,get second(){events.push("getter");delete this.third;return 2},third:3,[symbol]:4};const object=new Proxy(target,{ownKeys(value){events.push("keys");return Reflect.ownKeys(value)},getOwnPropertyDescriptor(value,key){events.push("descriptor:"+String(key));return Reflect.getOwnPropertyDescriptor(value,key)},get(value,key,receiver){events.push("get:"+String(key));return Reflect.get(value,key,receiver)}});const{first,...rest}=object;console.log(first,Object.keys(rest).join("|"),rest[symbol],events.join("|"));events.length=0;target.third=3;const copy={...object};console.log(Object.keys(copy).join("|"),copy[symbol],events.join("|"));
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
const events=[];const symbol=Symbol("entry");const target={first:1,get second(){events.push("getter");delete this.third;return 2},third:3,[symbol]:4};const object=new Proxy(target,{ownKeys(value){events.push("keys");return Reflect.ownKeys(value)},getOwnPropertyDescriptor(value,key){events.push("descriptor:"+String(key));return Reflect.getOwnPropertyDescriptor(value,key)},get(value,key,receiver){events.push("get:"+String(key));return Reflect.get(value,key,receiver)}});const{first,...rest}=object;console.log(first,Object.keys(rest).join("|"),rest[symbol],events.join("|"));events.length=0;target.third=3;const copy={...object};console.log(Object.keys(copy).join("|"),copy[symbol],events.join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
const events=[],symbol=Symbol("entry"),target={first:1,get second(){return events.push("getter"),delete this.third,2},third:3,[symbol]:4},object=new Proxy(target,{ownKeys(value){return events.push("keys"),Reflect.ownKeys(value)},getOwnPropertyDescriptor(value,key){return events.push("descriptor:"+String(key)),Reflect.getOwnPropertyDescriptor(value,key)},get(value,key,receiver){return events.push("get:"+String(key)),Reflect.get(value,key,receiver)}}),{first,...rest}=object;console.log(first,Object.keys(rest).join("|"),rest[symbol],events.join("|")),events.length=0,target.third=3;const copy={...object};console.log(Object.keys(copy).join("|"),copy[symbol],events.join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
let e=[],t=Symbol("entry"),s={first:1,get second(){return e.push("getter"),delete this.third,2},third:3,[t]:4},r=new Proxy(s,{ownKeys(t){return e.push("keys"),Reflect.ownKeys(t)},getOwnPropertyDescriptor(t,s){return e.push("descriptor:"+String(s)),Reflect.getOwnPropertyDescriptor(t,s)},get(t,s,r){return e.push("get:"+String(s)),Reflect.get(t,s,r)}}),{first:o,...n}=r;console.log(o,Object.keys(n).join("|"),n[t],e.join("|")),e.length=0,s.third=3;let c={...r};console.log(Object.keys(c).join("|"),c[t],e.join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
const events=[],symbol=Symbol("entry"),target={first:1,get second(){return events.push("getter"),delete this.third,2},third:3,[symbol]:4},object=new Proxy(target,{ownKeys(value){return events.push("keys"),Reflect.ownKeys(value)},getOwnPropertyDescriptor(value,key){return events.push("descriptor:"+String(key)),Reflect.getOwnPropertyDescriptor(value,key)},get(value,key,receiver){return events.push("get:"+String(key)),Reflect.get(value,key,receiver)}}),{first,...rest}=object;console.log(first,Object.keys(rest).join("|"),rest[symbol],events.join("|")),events.length=0,target.third=3;const copy={...object};console.log(Object.keys(copy).join("|"),copy[symbol],events.join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
const events=[],symbol=Symbol("entry"),target={first:1,get second(){events.push("getter")
delete this.third
return 2},third:3,[symbol]:4},object=new Proxy(target,{ownKeys(e){events.push("keys")
return Reflect.ownKeys(e)},getOwnPropertyDescriptor(e,t){events.push("descriptor:"+String(t))
return Reflect.getOwnPropertyDescriptor(e,t)},get(e,t,s){events.push("get:"+String(t))
return Reflect.get(e,t,s)}}),{first,...rest}=object
console.log(first,Object.keys(rest).join("|"),rest[symbol],events.join("|"))
events.length=0
target.third=3
const copy={...object}
console.log(Object.keys(copy).join("|"),copy[symbol],events.join("|"))

```

## prints {"mode":"copy"}: code

```
const events = [];
const symbol = Symbol("entry");
const target = {
	first: 1,
	get second() { events.push("getter"); delete this.third; return 2; },
	third: 3,
	[symbol]: 4
};
const object = new Proxy(target, {
	ownKeys(value) { events.push("keys"); return Reflect.ownKeys(value); },
	getOwnPropertyDescriptor(value, key) { events.push("descriptor:" + String(key)); return Reflect.getOwnPropertyDescriptor(value, key); },
	get(value, key, receiver) { events.push("get:" + String(key)); return Reflect.get(value, key, receiver); }
});
const { first, ...rest } = object;
console.log(first, Object.keys(rest).join("|"), rest[symbol], events.join("|"));
events.length = 0;
target.third = 3;
const copy = { ...object };
console.log(Object.keys(copy).join("|"), copy[symbol], events.join("|"));

```
