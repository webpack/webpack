## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] ([15,16] function[16,24] ([25,26] )[26,27] {[28,29] name[31,38] .[38,39] name[39,42] ([42,43] name[43,49] .[49,50] name[50,69] ([69,70] class[70,75] {[76,77] [[80,81] name[81,90] [[90,91] num[91,92] ][92,93] ][93,94] ([94,95] )[95,96] {[97,98] }[98,99] }[101,102] .[102,103] name[103,112] )[112,113] .[113,114] name[114,118] ([118,119] )[119,120] )[120,121] ;[121,122] }[123,124] )[124,125] ([125,126] string[126,134|127,133]="method" )[134,135] ;[135,136] ([138,139] function[139,147] ([148,149] )[149,150] {[151,152] name[154,161] .[161,162] name[162,165] ([165,166] new[166,169] ([170,171] class[171,176] extends[177,184] name[185,194] [[194,195] num[195,196] ][196,197] {[198,199] }[199,200] )[200,201] ([201,202] num[202,203] )[203,204] .[204,205] name[205,211] )[211,212] ;[212,213] }[214,215] )[215,216] ([216,217] name[217,222] )[222,223] ;[223,224] ([226,227] function[227,235] ([236,237] )[237,238] {[239,240] name[242,249] .[249,250] name[250,253] ([253,254] name[254,260] .[260,261] name[261,280] ([280,281] new[281,284] ([285,286] class[286,291] {[292,293] [[296,297] name[297,306] [[306,307] num[307,308] ][308,309] ][309,310] =[311,312] num[313,314] ;[314,315] }[317,318] )[318,319] ([319,320] )[320,321] )[321,322] .[322,323] name[323,327] ([327,328] )[328,329] )[329,330] ;[330,331] }[332,333] )[333,334] ([334,335] string[335,342|336,341]="field" )[342,343] ;[343,344] ([346,347] function[347,355] ([356,357] )[357,358] {[359,360] class[362,367] name[368,373] {[374,375] name[378,384] [[385,386] name[386,395] [[395,396] num[396,397] ][397,398] ][398,399] =[400,401] num[402,403] ;[403,404] }[406,407] name[409,416] .[416,417] name[417,420] ([420,421] name[421,426] .[426,427] name[427,432] )[432,433] ;[433,434] }[435,436] )[436,437] ([437,438] string[438,445|439,444]="field" )[445,446] ;[446,447] ([449,450] function[450,458] ([459,460] )[460,461] {[462,463] name[465,472] .[472,473] name[473,476] ([476,477] name[477,483] .[483,484] name[484,503] ([503,504] class[504,509] {[510,511] [[514,515] new[515,518] .[518,519] name[519,525] ][525,526] ([526,527] )[527,528] {[529,530] }[530,531] }[533,534] .[534,535] name[535,544] )[544,545] .[545,546] name[546,550] ([550,551] )[551,552] )[552,553] ;[553,554] }[555,556] )[556,557] ([557,558] )[558,559] ;[559,560] ([562,563] function[563,571] ([572,573] )[573,574] {[575,576] name[578,585] .[585,586] name[586,589] ([589,590] name[590,596] .[596,597] name[597,616] ([616,617] class[617,622] {[623,624] [[627,628] this[628,632] ==/!=/===/!==[633,636] name[637,646] ?[647,648] string[649,655|650,654]="none" :[656,657] string[658,664|659,663]="some" ][664,665] ([665,666] )[666,667] {[668,669] }[669,670] }[672,673] .[673,674] name[674,683] )[683,684] .[684,685] name[685,689] ([689,690] )[690,691] )[691,692] ;[692,693] }[694,695] )[695,696] ([696,697] )[697,698] ;[698,699] ([701,702] function[702,710] ([711,712] )[712,713] {[714,715] class[717,722] name[723,728] {[729,730] name[733,738] =[739,740] num[741,742] ;[742,743] name[746,750] ([750,751] )[751,752] {[753,754] return[758,764] this[765,769] .[769,770] name[770,775] ;[775,776] }[779,780] name[783,789] name[790,795] =[796,797] num[798,799] ;[799,800] name[803,809] name[810,814] ([814,815] )[815,816] {[817,818] return[822,828] this[829,833] .[833,834] name[834,839] ;[839,840] }[843,844] }[846,847] name[849,856] .[856,857] name[857,860] ([860,861] new[861,864] name[865,870] ([870,871] )[871,872] .[872,873] name[873,877] ([877,878] )[878,879] ,[879,880] name[881,886] .[886,887] name[887,891] ([891,892] )[892,893] )[893,894] ;[894,895] }[896,897] )[897,898] ([898,899] )[899,900] ;[900,901] end=902
```

## parses: tree

```
Program[0,902] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[15,136]
    expression: CallExpression[15,135]
      callee: FunctionExpression[16,124]
        body: BlockStatement[28,124]
          body: ExpressionStatement[31,122]
            expression: CallExpression[31,121]
              callee: MemberExpression[31,42]
                object: Identifier[31,38] name="console"
                property: Identifier[39,42] name="log"
              arguments: CallExpression[43,120]
                callee: MemberExpression[43,118]
                  object: CallExpression[43,113]
                    callee: MemberExpression[43,69]
                      object: Identifier[43,49] name="Object"
                      property: Identifier[50,69] name="getOwnPropertyNames"
                    arguments: MemberExpression[70,112]
                      object: ClassExpression[70,102]
                        body: ClassBody[76,102]
                          body: MethodDefinition[80,99] computed kind="method"
                            key: MemberExpression[81,93] computed
                              object: Identifier[81,90] name="arguments"
                              property: Literal[91,92] value=0 raw="0"
                            value: FunctionExpression[94,99]
                              body: BlockStatement[97,99]
                      property: Identifier[103,112] name="prototype"
                  property: Identifier[114,118] name="join"
      arguments: Literal[126,134] value="method" raw="\"method\""
  body[2]: ExpressionStatement[138,224]
    expression: CallExpression[138,223]
      callee: FunctionExpression[139,215]
        body: BlockStatement[151,215]
          body: ExpressionStatement[154,213]
            expression: CallExpression[154,212]
              callee: MemberExpression[154,165]
                object: Identifier[154,161] name="console"
                property: Identifier[162,165] name="log"
              arguments: MemberExpression[166,211]
                object: NewExpression[166,204]
                  callee: ClassExpression[171,200]
                    superClass: MemberExpression[185,197] computed
                      object: Identifier[185,194] name="arguments"
                      property: Literal[195,196] value=0 raw="0"
                    body: ClassBody[198,200]
                  arguments: Literal[202,203] value=2 raw="2"
                property: Identifier[205,211] name="length"
      arguments: Identifier[217,222] name="Array"
  body[3]: ExpressionStatement[226,344]
    expression: CallExpression[226,343]
      callee: FunctionExpression[227,333]
        body: BlockStatement[239,333]
          body: ExpressionStatement[242,331]
            expression: CallExpression[242,330]
              callee: MemberExpression[242,253]
                object: Identifier[242,249] name="console"
                property: Identifier[250,253] name="log"
              arguments: CallExpression[254,329]
                callee: MemberExpression[254,327]
                  object: CallExpression[254,322]
                    callee: MemberExpression[254,280]
                      object: Identifier[254,260] name="Object"
                      property: Identifier[261,280] name="getOwnPropertyNames"
                    arguments: NewExpression[281,321]
                      callee: ClassExpression[286,318]
                        body: ClassBody[292,318]
                          body: PropertyDefinition[296,315] computed
                            key: MemberExpression[297,309] computed
                              object: Identifier[297,306] name="arguments"
                              property: Literal[307,308] value=0 raw="0"
                            value: Literal[313,314] value=5 raw="5"
                  property: Identifier[323,327] name="join"
      arguments: Literal[335,342] value="field" raw="\"field\""
  body[4]: ExpressionStatement[346,447]
    expression: CallExpression[346,446]
      callee: FunctionExpression[347,436]
        body: BlockStatement[359,436]
          body[0]: ClassDeclaration[362,407]
            id: Identifier[368,373] name="Value"
            body: ClassBody[374,407]
              body: PropertyDefinition[378,404] computed static
                key: MemberExpression[386,398] computed
                  object: Identifier[386,395] name="arguments"
                  property: Literal[396,397] value=0 raw="0"
                value: Literal[402,403] value=8 raw="8"
          body[1]: ExpressionStatement[409,434]
            expression: CallExpression[409,433]
              callee: MemberExpression[409,420]
                object: Identifier[409,416] name="console"
                property: Identifier[417,420] name="log"
              arguments: MemberExpression[421,432]
                object: Identifier[421,426] name="Value"
                property: Identifier[427,432] name="field"
      arguments: Literal[438,445] value="field" raw="\"field\""
  body[5]: ExpressionStatement[449,560]
    expression: CallExpression[449,559]
      callee: FunctionExpression[450,556]
        body: BlockStatement[462,556]
          body: ExpressionStatement[465,554]
            expression: CallExpression[465,553]
              callee: MemberExpression[465,476]
                object: Identifier[465,472] name="console"
                property: Identifier[473,476] name="log"
              arguments: CallExpression[477,552]
                callee: MemberExpression[477,550]
                  object: CallExpression[477,545]
                    callee: MemberExpression[477,503]
                      object: Identifier[477,483] name="Object"
                      property: Identifier[484,503] name="getOwnPropertyNames"
                    arguments: MemberExpression[504,544]
                      object: ClassExpression[504,534]
                        body: ClassBody[510,534]
                          body: MethodDefinition[514,531] computed kind="method"
                            key: MetaProperty[515,525]
                              meta: Identifier[515,518] name="new"
                              property: Identifier[519,525] name="target"
                            value: FunctionExpression[526,531]
                              body: BlockStatement[529,531]
                      property: Identifier[535,544] name="prototype"
                  property: Identifier[546,550] name="join"
  body[6]: ExpressionStatement[562,699]
    expression: CallExpression[562,698]
      callee: FunctionExpression[563,695]
        body: BlockStatement[575,695]
          body: ExpressionStatement[578,693]
            expression: CallExpression[578,692]
              callee: MemberExpression[578,589]
                object: Identifier[578,585] name="console"
                property: Identifier[586,589] name="log"
              arguments: CallExpression[590,691]
                callee: MemberExpression[590,689]
                  object: CallExpression[590,684]
                    callee: MemberExpression[590,616]
                      object: Identifier[590,596] name="Object"
                      property: Identifier[597,616] name="getOwnPropertyNames"
                    arguments: MemberExpression[617,683]
                      object: ClassExpression[617,673]
                        body: ClassBody[623,673]
                          body: MethodDefinition[627,670] computed kind="method"
                            key: ConditionalExpression[628,664]
                              test: BinaryExpression[628,646] operator="==="
                                left: ThisExpression[628,632]
                                right: Identifier[637,646] name="undefined"
                              consequent: Literal[649,655] value="none" raw="\"none\""
                              alternate: Literal[658,664] value="some" raw="\"some\""
                            value: FunctionExpression[665,670]
                              body: BlockStatement[668,670]
                      property: Identifier[674,683] name="prototype"
                  property: Identifier[685,689] name="join"
  body[7]: ExpressionStatement[701,901]
    expression: CallExpression[701,900]
      callee: FunctionExpression[702,897]
        body: BlockStatement[714,897]
          body[0]: ClassDeclaration[717,847]
            id: Identifier[723,728] name="Value"
            body: ClassBody[729,847]
              body[0]: PropertyDefinition[733,743]
                key: Identifier[733,738] name="value"
                value: Literal[741,742] value=3 raw="3"
              body[1]: MethodDefinition[746,780] kind="method"
                key: Identifier[746,750] name="read"
                value: FunctionExpression[750,780]
                  body: BlockStatement[753,780]
                    body: ReturnStatement[758,776]
                      argument: MemberExpression[765,775]
                        object: ThisExpression[765,769]
                        property: Identifier[770,775] name="value"
              body[2]: PropertyDefinition[783,800] static
                key: Identifier[790,795] name="value"
                value: Literal[798,799] value=4 raw="4"
              body[3]: MethodDefinition[803,844] static kind="method"
                key: Identifier[810,814] name="read"
                value: FunctionExpression[814,844]
                  body: BlockStatement[817,844]
                    body: ReturnStatement[822,840]
                      argument: MemberExpression[829,839]
                        object: ThisExpression[829,833]
                        property: Identifier[834,839] name="value"
          body[1]: ExpressionStatement[849,895]
            expression: CallExpression[849,894]
              callee: MemberExpression[849,860]
                object: Identifier[849,856] name="console"
                property: Identifier[857,860] name="log"
              arguments[0]: CallExpression[861,879]
                callee: MemberExpression[861,877]
                  object: NewExpression[861,872]
                    callee: Identifier[865,870] name="Value"
                  property: Identifier[873,877] name="read"
              arguments[1]: CallExpression[881,893]
                callee: MemberExpression[881,891]
                  object: Identifier[881,886] name="Value"
                  property: Identifier[887,891] name="read"
```

## prints {"mode":"beautify"}: code

```
"use strict";
(
  function() {
    console.log(
      Object.getOwnPropertyNames(
        class {
          [arguments[0]]() {}
        }.prototype
      )
        .join()
    );
  }
)("method");
(
  function() {
    console.log(new class extends arguments[0] {}(2).length);
  }
)(Array);
(
  function() {
    console.log(
      Object.getOwnPropertyNames(
        new class {
          [arguments[0]]=5;
        }
      )
        .join()
    );
  }
)("field");
(
  function() {
    class Value {
      static [arguments[0]]=8;
    }
    console.log(Value.field);
  }
)("field");
(
  function() {
    console.log(
      Object.getOwnPropertyNames(
        class {
          [new.target]() {}
        }.prototype
      )
        .join()
    );
  }
)();
(
  function() {
    console.log(
      Object.getOwnPropertyNames(
        class {
          [this === undefined ? "none" : "some"]() {}
        }.prototype
      )
        .join()
    );
  }
)();
(
  function() {
    class Value {
      value=3;
      read() {
        return this.value;
      }
      static value=4;
      static read() {
        return this.value;
      }
    }
    console.log((new Value).read(), Value.read());
  }
)();
```

## prints {"mode":"minify"}: code

```
"use strict";(function(){console.log(Object.getOwnPropertyNames(class{[arguments[0]](){}}.prototype).join())})("method");(function(){console.log(new class extends arguments[0]{}(2).length)})(Array);(function(){console.log(Object.getOwnPropertyNames(new class{[arguments[0]]=5}).join())})("field");(function(){class Value{static[arguments[0]]=8}console.log(Value.field)})("field");(function(){console.log(Object.getOwnPropertyNames(class{[new.target](){}}.prototype).join())})();(function(){console.log(Object.getOwnPropertyNames(class{[this===undefined?"none":"some"](){}}.prototype).join())})();(function(){class Value{value=3;read(){return this.value}static value=4;static read(){return this.value}}console.log((new Value).read(),Value.read())})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
"use strict";(function(){console.log(Object.getOwnPropertyNames(class{[arguments[0]](){}}.prototype).join())})("method");(function(){console.log(new class extends arguments[0]{}(2).length)})(Array);(function(){console.log(Object.getOwnPropertyNames(new class{[arguments[0]]=5}).join())})("field");(function(){class Value{static[arguments[0]]=8}console.log(Value.field)})("field");(function(){console.log(Object.getOwnPropertyNames(class{[new.target](){}}.prototype).join())})();(function(){console.log(Object.getOwnPropertyNames(class{[this===void 0?"none":"some"](){}}.prototype).join())})();{class Value{value=3;read(){return this.value}static value=4;static read(){return this.value}}console.log((new Value).read(),Value.read())}
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":true,"toplevel":true}: code

```
"use strict";(function(){console.log(Object.getOwnPropertyNames(class{[arguments[0]](){}}.prototype).join())})("method");(function(){console.log(new class extends arguments[0]{}(2).length)})(Array);(function(){console.log(Object.getOwnPropertyNames(new class{[arguments[0]]=5}).join())})("field");(function(){class e{static[arguments[0]]=8}console.log(e.field)})("field");(function(){console.log(Object.getOwnPropertyNames(class{[new.target](){}}.prototype).join())})();(function(){console.log(Object.getOwnPropertyNames(class{[this===void 0?"none":"some"](){}}.prototype).join())})();{class e{value=3;read(){return this.value}static value=4;static read(){return this.value}}console.log((new e).read(),e.read())}
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
"use strict";(function(){console.log(Object.getOwnPropertyNames(class{[arguments[0]](){}}.prototype).join())})("method");(function(){console.log(new class extends arguments[0]{}(2).length)})(Array);(function(){console.log(Object.getOwnPropertyNames(new class{[arguments[0]]=5}).join())})("field");(function(){class e{static[arguments[0]]=8}console.log(e.field)})("field");(function(){console.log(Object.getOwnPropertyNames(class{[new.target](){}}.prototype).join())})();(function(){console.log(Object.getOwnPropertyNames(class{[this===void 0?"none":"some"](){}}.prototype).join())})();{class e{value=3;read(){return this.value}static value=4;static read(){return this.value}}console.log((new e).read(),e.read())}
```

## prints {"mode":"copy"}: code

```
"use strict";

(function () {
	console.log(Object.getOwnPropertyNames(class {
		[arguments[0]]() {}
	}.prototype).join());
})("method");

(function () {
	console.log(new (class extends arguments[0] {})(2).length);
})(Array);

(function () {
	console.log(Object.getOwnPropertyNames(new (class {
		[arguments[0]] = 5;
	})()).join());
})("field");

(function () {
	class Value {
		static [arguments[0]] = 8;
	}
	console.log(Value.field);
})("field");

(function () {
	console.log(Object.getOwnPropertyNames(class {
		[new.target]() {}
	}.prototype).join());
})();

(function () {
	console.log(Object.getOwnPropertyNames(class {
		[this === undefined ? "none" : "some"]() {}
	}.prototype).join());
})();

(function () {
	class Value {
		value = 3;
		read() {
			return this.value;
		}
		static value = 4;
		static read() {
			return this.value;
		}
	}
	console.log(new Value().read(), Value.read());
})();

```
