## tokenizes: tokens

```
function[0,8] name[9,27] ([27,28] )[28,29] {[30,31] return[33,39] num[40,41] ;[41,42] }[43,44] name[45,55] .[55,56] name[56,74] =[75,76] {[77,78] name[80,84] ([84,85] name[85,90] )[90,91] {[92,93] return[96,102] name[103,108] *[109,110] num[111,112] *[113,114] ([115,116] function[116,124] ([125,126] )[126,127] {[128,129] try[133,136] {[137,138] return[139,145] num[146,147] ;[147,148] }[149,150] finally[151,158] {[159,160] }[160,161] }[164,165] )[165,166] ([166,167] )[167,168] ;[168,169] }[171,172] ,[172,173] name[175,181] ([181,182] name[182,187] )[187,188] {[189,190] return[193,199] name[200,205] *[206,207] ([208,209] function[209,217] ([218,219] )[219,220] {[221,222] try[226,229] {[230,231] return[232,238] num[239,240] ;[240,241] }[242,243] finally[244,251] {[252,253] }[253,254] }[257,258] )[258,259] ([259,260] )[260,261] *[262,263] num[264,265] ;[265,266] }[268,269] ,[269,270] name[272,278] ([278,279] name[279,284] )[284,285] {[286,287] var[290,293] name[294,303] =[304,305] name[306,311] *[312,313] ([314,315] function[315,323] ([324,325] )[325,326] {[327,328] try[332,335] {[336,337] return[338,344] num[345,346] ;[346,347] }[348,349] finally[350,357] {[358,359] }[359,360] }[363,364] )[364,365] ([365,366] )[366,367] ;[367,368] return[371,377] name[378,387] *[388,389] num[390,391] ;[391,392] }[394,395] ,[395,396] name[398,403] ([403,404] name[404,409] )[409,410] {[411,412] return[415,421] +/-[422,423] ([423,424] name[424,429] *[430,431] num[432,433] *[434,435] ([436,437] function[437,445] ([446,447] )[447,448] {[449,450] try[454,457] {[458,459] return[460,466] num[467,468] ;[468,469] }[470,471] finally[472,479] {[480,481] }[481,482] }[485,486] )[486,487] ([487,488] )[488,489] )[489,490] ;[490,491] }[493,494] ,[494,495] name[497,503] ([503,504] name[504,509] )[509,510] {[511,512] return[515,521] name[522,527] *[528,529] num[530,531] *[532,533] [[534,535] num[535,537] ,[537,538] num[539,541] ][541,542] .[542,543] name[543,549] ;[549,550] }[552,553] ,[553,554] name[556,563] ([563,564] name[564,569] )[569,570] {[571,572] return[575,581] name[582,587] *[588,589] num[590,591] *[592,593] name[594,600] .[600,601] name[601,608] ;[608,609] }[611,612] ,[612,613] name[615,622] ([622,623] name[623,628] )[628,629] {[630,631] return[634,640] name[641,646] *[647,648] num[649,650] *[651,652] name[653,659] .[659,660] name[660,669] ;[669,670] }[672,673] ,[673,674] name[676,684] ([684,685] name[685,690] )[690,691] {[692,693] return[696,702] name[703,708] *[709,710] name[711,729] ([729,730] )[730,731] *[732,733] num[734,735] ;[735,736] }[738,739] ,[739,740] name[742,748] ([748,749] name[749,754] )[754,755] {[756,757] return[760,766] name[767,772] *[773,774] num[775,776] *[777,778] ([779,780] function[780,788] ([789,790] )[790,791] {[792,793] name[797,807] .[807,808] name[808,826] ([826,827] string[827,835|828,834]="before" )[835,836] ;[836,837] return[841,847] num[848,849] ;[849,850] }[853,854] )[854,855] ([855,856] )[856,857] ;[857,858] }[860,861] ,[861,862] name[864,870] ([870,871] name[871,876] )[876,877] {[878,879] return[882,888] name[889,894] *[895,896] num[897,898] *[899,900] name[901,911] .[911,912] name[912,928] .[928,929] name[929,934] ;[934,935] }[937,938] ,[938,939] name[941,947] ([947,948] name[948,953] )[953,954] {[955,956] return[959,965] name[966,971] *[972,973] num[974,975] *[976,977] name[978,988] .[988,989] name[989,1005] .[1005,1006] name[1006,1009] ([1009,1010] )[1010,1011] ;[1011,1012] }[1014,1015] }[1016,1017] ;[1017,1018] end=1019
```

## parses: tree

```
Program[0,1019] sourceType="module"
  body[0]: FunctionDeclaration[0,44]
    id: Identifier[9,27] name="retainedProductOne"
    body: BlockStatement[30,44]
      body: ReturnStatement[33,42]
        argument: Literal[40,41] value=1 raw="1"
  body[1]: ExpressionStatement[45,1018]
    expression: AssignmentExpression[45,1017] operator="="
      left: MemberExpression[45,74]
        object: Identifier[45,55] name="globalThis"
        property: Identifier[56,74] name="ownedProductChecks"
      right: ObjectExpression[77,1017]
        properties[0]: Property[80,172] method kind="init"
          key: Identifier[80,84] name="late"
          value: FunctionExpression[84,172]
            params: Identifier[85,90] name="value"
            body: BlockStatement[92,172]
              body: ReturnStatement[96,169]
                argument: BinaryExpression[103,168] operator="*"
                  left: BinaryExpression[103,112] operator="*"
                    left: Identifier[103,108] name="value"
                    right: Literal[111,112] value=1 raw="1"
                  right: CallExpression[115,168]
                    callee: FunctionExpression[116,165]
                      body: BlockStatement[128,165]
                        body: TryStatement[133,161]
                          block: BlockStatement[137,150]
                            body: ReturnStatement[139,148]
                              argument: Literal[146,147] value=2 raw="2"
                          finalizer: BlockStatement[159,161]
        properties[1]: Property[175,269] method kind="init"
          key: Identifier[175,181] name="erased"
          value: FunctionExpression[181,269]
            params: Identifier[182,187] name="value"
            body: BlockStatement[189,269]
              body: ReturnStatement[193,266]
                argument: BinaryExpression[200,265] operator="*"
                  left: BinaryExpression[200,261] operator="*"
                    left: Identifier[200,205] name="value"
                    right: CallExpression[208,261]
                      callee: FunctionExpression[209,258]
                        body: BlockStatement[221,258]
                          body: TryStatement[226,254]
                            block: BlockStatement[230,243]
                              body: ReturnStatement[232,241]
                                argument: Literal[239,240] value=1 raw="1"
                            finalizer: BlockStatement[252,254]
                  right: Literal[264,265] value=2 raw="2"
        properties[2]: Property[272,395] method kind="init"
          key: Identifier[272,278] name="copied"
          value: FunctionExpression[278,395]
            params: Identifier[279,284] name="value"
            body: BlockStatement[286,395]
              body[0]: VariableDeclaration[290,368] kind="var"
                declarations: VariableDeclarator[294,367]
                  id: Identifier[294,303] name="converted"
                  init: BinaryExpression[306,367] operator="*"
                    left: Identifier[306,311] name="value"
                    right: CallExpression[314,367]
                      callee: FunctionExpression[315,364]
                        body: BlockStatement[327,364]
                          body: TryStatement[332,360]
                            block: BlockStatement[336,349]
                              body: ReturnStatement[338,347]
                                argument: Literal[345,346] value=1 raw="1"
                            finalizer: BlockStatement[358,360]
              body[1]: ReturnStatement[371,392]
                argument: BinaryExpression[378,391] operator="*"
                  left: Identifier[378,387] name="converted"
                  right: Literal[390,391] value=2 raw="2"
        properties[3]: Property[398,494] method kind="init"
          key: Identifier[398,403] name="unary"
          value: FunctionExpression[403,494]
            params: Identifier[404,409] name="value"
            body: BlockStatement[411,494]
              body: ReturnStatement[415,491]
                argument: UnaryExpression[422,490] prefix operator="-"
                  argument: BinaryExpression[424,489] operator="*"
                    left: BinaryExpression[424,433] operator="*"
                      left: Identifier[424,429] name="value"
                      right: Literal[432,433] value=1 raw="1"
                    right: CallExpression[436,489]
                      callee: FunctionExpression[437,486]
                        body: BlockStatement[449,486]
                          body: TryStatement[454,482]
                            block: BlockStatement[458,471]
                              body: ReturnStatement[460,469]
                                argument: Literal[467,468] value=2 raw="2"
                            finalizer: BlockStatement[480,482]
        properties[4]: Property[497,553] method kind="init"
          key: Identifier[497,503] name="length"
          value: FunctionExpression[503,553]
            params: Identifier[504,509] name="value"
            body: BlockStatement[511,553]
              body: ReturnStatement[515,550]
                argument: BinaryExpression[522,549] operator="*"
                  left: BinaryExpression[522,531] operator="*"
                    left: Identifier[522,527] name="value"
                    right: Literal[530,531] value=1 raw="1"
                  right: MemberExpression[534,549]
                    object: ArrayExpression[534,542]
                      elements[0]: Literal[535,537] value=10 raw="10"
                      elements[1]: Literal[539,541] value=20 raw="20"
                    property: Identifier[543,549] name="length"
        properties[5]: Property[556,612] method kind="init"
          key: Identifier[556,563] name="epsilon"
          value: FunctionExpression[563,612]
            params: Identifier[564,569] name="value"
            body: BlockStatement[571,612]
              body: ReturnStatement[575,609]
                argument: BinaryExpression[582,608] operator="*"
                  left: BinaryExpression[582,591] operator="*"
                    left: Identifier[582,587] name="value"
                    right: Literal[590,591] value=1 raw="1"
                  right: MemberExpression[594,608]
                    object: Identifier[594,600] name="Number"
                    property: Identifier[601,608] name="EPSILON"
        properties[6]: Property[615,673] method kind="init"
          key: Identifier[615,622] name="minimum"
          value: FunctionExpression[622,673]
            params: Identifier[623,628] name="value"
            body: BlockStatement[630,673]
              body: ReturnStatement[634,670]
                argument: BinaryExpression[641,669] operator="*"
                  left: BinaryExpression[641,650] operator="*"
                    left: Identifier[641,646] name="value"
                    right: Literal[649,650] value=1 raw="1"
                  right: MemberExpression[653,669]
                    object: Identifier[653,659] name="Number"
                    property: Identifier[660,669] name="MIN_VALUE"
        properties[7]: Property[676,739] method kind="init"
          key: Identifier[676,684] name="retained"
          value: FunctionExpression[684,739]
            params: Identifier[685,690] name="value"
            body: BlockStatement[692,739]
              body: ReturnStatement[696,736]
                argument: BinaryExpression[703,735] operator="*"
                  left: BinaryExpression[703,731] operator="*"
                    left: Identifier[703,708] name="value"
                    right: CallExpression[711,731]
                      callee: Identifier[711,729] name="retainedProductOne"
                  right: Literal[734,735] value=2 raw="2"
        properties[8]: Property[742,861] method kind="init"
          key: Identifier[742,748] name="prefix"
          value: FunctionExpression[748,861]
            params: Identifier[749,754] name="value"
            body: BlockStatement[756,861]
              body: ReturnStatement[760,858]
                argument: BinaryExpression[767,857] operator="*"
                  left: BinaryExpression[767,776] operator="*"
                    left: Identifier[767,772] name="value"
                    right: Literal[775,776] value=1 raw="1"
                  right: CallExpression[779,857]
                    callee: FunctionExpression[780,854]
                      body: BlockStatement[792,854]
                        body[0]: ExpressionStatement[797,837]
                          expression: CallExpression[797,836]
                            callee: MemberExpression[797,826]
                              object: Identifier[797,807] name="globalThis"
                              property: Identifier[808,826] name="recordOwnedProduct"
                            arguments: Literal[827,835] value="before" raw="\"before\""
                        body[1]: ReturnStatement[841,850]
                          argument: Literal[848,849] value=2 raw="2"
        properties[9]: Property[864,938] method kind="init"
          key: Identifier[864,870] name="getter"
          value: FunctionExpression[870,938]
            params: Identifier[871,876] name="value"
            body: BlockStatement[878,938]
              body: ReturnStatement[882,935]
                argument: BinaryExpression[889,934] operator="*"
                  left: BinaryExpression[889,898] operator="*"
                    left: Identifier[889,894] name="value"
                    right: Literal[897,898] value=1 raw="1"
                  right: MemberExpression[901,934]
                    object: MemberExpression[901,928]
                      object: Identifier[901,911] name="globalThis"
                      property: Identifier[912,928] name="ownedCoefficient"
                    property: Identifier[929,934] name="value"
        properties[10]: Property[941,1015] method kind="init"
          key: Identifier[941,947] name="callee"
          value: FunctionExpression[947,1015]
            params: Identifier[948,953] name="value"
            body: BlockStatement[955,1015]
              body: ReturnStatement[959,1012]
                argument: BinaryExpression[966,1011] operator="*"
                  left: BinaryExpression[966,975] operator="*"
                    left: Identifier[966,971] name="value"
                    right: Literal[974,975] value=1 raw="1"
                  right: CallExpression[978,1011]
                    callee: MemberExpression[978,1009]
                      object: MemberExpression[978,1005]
                        object: Identifier[978,988] name="globalThis"
                        property: Identifier[989,1005] name="ownedCoefficient"
                      property: Identifier[1006,1009] name="two"
```

## prints {"mode":"beautify"}: code

```
function retainedProductOne() {
  return 1;
}
globalThis.ownedProductChecks = {
  late(value) {
    return value * 1 *
      function () {
        try {
          return 2;
        } finally {}
      }();
  },
  erased(value) {
    return value *
      function () {
        try {
          return 1;
        } finally {}
      }() *
      2;
  },
  copied(value) {
    var converted =
      value *
      function () {
        try {
          return 1;
        } finally {}
      }();
    return converted * 2;
  },
  unary(value) {
    return -(
        value * 1 * function () {
          try {
            return 2;
          } finally {}
        }()
      );
  },
  length(value) {
    return value * 1 * [10, 20].length;
  },
  epsilon(value) {
    return value * 1 * Number.EPSILON;
  },
  minimum(value) {
    return value * 1 * Number.MIN_VALUE;
  },
  retained(value) {
    return value * retainedProductOne() * 2;
  },
  prefix(value) {
    return value * 1 *
      function () {
        globalThis.recordOwnedProduct("before");
        return 2;
      }();
  },
  getter(value) {
    return value * 1 * globalThis.ownedCoefficient.value;
  },
  callee(value) {
    return value * 1 * globalThis.ownedCoefficient.two();
  },
};
```

## prints {"mode":"minify"}: code

```
function retainedProductOne(){return 1}globalThis.ownedProductChecks={late(value){return value*1*function(){try{return 2}finally{}}()},erased(value){return value*function(){try{return 1}finally{}}()*2},copied(value){var converted=value*function(){try{return 1}finally{}}();return converted*2},unary(value){return-(value*1*function(){try{return 2}finally{}}())},length(value){return value*1*[10,20].length},epsilon(value){return value*1*Number.EPSILON},minimum(value){return value*1*Number.MIN_VALUE},retained(value){return value*retainedProductOne()*2},prefix(value){return value*1*function(){globalThis.recordOwnedProduct("before");return 2}()},getter(value){return value*1*globalThis.ownedCoefficient.value},callee(value){return value*1*globalThis.ownedCoefficient.two()}};
```

## prints {"mode":"minify","sourceType":"script","module":false,"mangle":false,"compress":{"toplevel":true}}: code

```
function retainedProductOne(){return 1}globalThis.ownedProductChecks={late(value){return value*2},erased(value){return value*2},copied(value){return value*2},unary(value){return-(value*2)},length(value){return value*2},epsilon(value){return value*1*Number.EPSILON},minimum(value){return value*5e-324},retained(value){return value*retainedProductOne()*2},prefix(value){return value*1*(globalThis.recordOwnedProduct("before"),2)},getter(value){return value*1*globalThis.ownedCoefficient.value},callee(value){return value*1*globalThis.ownedCoefficient.two()}};
```

## prints {"mode":"minify","sourceType":"script","module":false,"mangle":true,"compress":{"toplevel":true}}: code

```
function retainedProductOne(){return 1}globalThis.ownedProductChecks={late(e){return e*2},erased(e){return e*2},copied(e){return e*2},unary(e){return-(e*2)},length(e){return e*2},epsilon(e){return e*1*Number.EPSILON},minimum(e){return e*5e-324},retained(e){return e*retainedProductOne()*2},prefix(e){return e*1*(globalThis.recordOwnedProduct("before"),2)},getter(e){return e*1*globalThis.ownedCoefficient.value},callee(e){return e*1*globalThis.ownedCoefficient.two()}};
```

## prints {"mode":"minify","sourceType":"module","module":false,"mangle":false,"compress":{"toplevel":true}}: code

```
function retainedProductOne(){return 1}globalThis.ownedProductChecks={late(value){return value*2},erased(value){return value*2},copied(value){return value*2},unary(value){return-(value*2)},length(value){return value*2},epsilon(value){return value*1*Number.EPSILON},minimum(value){return value*5e-324},retained(value){return value*retainedProductOne()*2},prefix(value){return value*1*(globalThis.recordOwnedProduct("before"),2)},getter(value){return value*1*globalThis.ownedCoefficient.value},callee(value){return value*1*globalThis.ownedCoefficient.two()}};
```

## prints {"mode":"minify","sourceType":"module","module":false,"mangle":true,"compress":{"toplevel":true}}: code

```
function e(){return 1}globalThis.ownedProductChecks={late(e){return e*2},erased(e){return e*2},copied(e){return e*2},unary(e){return-(e*2)},length(e){return e*2},epsilon(e){return e*1*Number.EPSILON},minimum(e){return e*5e-324},retained(r){return r*e()*2},prefix(e){return e*1*(globalThis.recordOwnedProduct("before"),2)},getter(e){return e*1*globalThis.ownedCoefficient.value},callee(e){return e*1*globalThis.ownedCoefficient.two()}};
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"map":true}: code

```
function retainedProductOne(){return 1}globalThis.ownedProductChecks={late(value){return value*2},erased(value){return value*2},copied(value){return value*2},unary(value){return-(value*2)},length(value){return value*2},epsilon(value){return value*1*Number.EPSILON},minimum(value){return value*5e-324},retained(value){return value*retainedProductOne()*2},prefix(value){return value*1*(globalThis.recordOwnedProduct("before"),2)},getter(value){return value*1*globalThis.ownedCoefficient.value},callee(value){return value*1*globalThis.ownedCoefficient.two()}};
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"map":true}: map

```
1:0 function  <- 1:0
1:9 retainedProductOne(){ <- 1:9 retainedProductOne
1:30 return  <- 2:1
1:37 1} <- 2:8
1:39 globalThis.ownedProductChecks= <- 4:0 globalThis
1:69 { <- 4:32
1:70 late( <- 5:1
1:75 value){ <- 5:6 value
1:82 return  <- 6:2
1:89 value* <- 6:9 value
1:95 2}, <- 6:21
1:98 erased( <- 10:1
1:105 value){ <- 10:8 value
1:112 return  <- 11:2
1:119 value* <- 11:9 value
1:125 2}, <- 13:9
1:128 copied( <- 15:1
1:135 value){ <- 15:8 value
1:142 return  <- 19:2
1:149 value* <- 16:18 value
1:155 2}, <- 19:21
1:158 unary( <- 21:1
1:164 value){ <- 21:7 value
1:171 return <- 22:2
1:177 - <- 22:9
1:178 ( <- 22:11
1:179 value* <- 22:11 value
1:185 2)}, <- 22:23
1:189 length( <- 26:1
1:196 value){ <- 26:8 value
1:203 return  <- 27:2
1:210 value* <- 27:9 value
1:216 2}, <- 27:21
1:219 epsilon( <- 29:1
1:227 value){ <- 29:9 value
1:234 return  <- 30:2
1:241 value* <- 30:9 value
1:247 1* <- 30:17
1:249 Number.EPSILON}, <- 30:21 Number
1:265 minimum( <- 32:1
1:273 value){ <- 32:9 value
1:280 return  <- 33:2
1:287 value* <- 33:9 value
1:293 5e-324}, <- 33:21
1:301 retained( <- 35:1
1:310 value){ <- 35:10 value
1:317 return  <- 36:2
1:324 value* <- 36:9 value
1:330 retainedProductOne()* <- 36:17 retainedProductOne
1:351 2}, <- 36:40
1:354 prefix( <- 38:1
1:361 value){ <- 38:8 value
1:368 return  <- 39:2
1:375 value* <- 39:9 value
1:381 1* <- 39:17
1:383 ( <- 39:21
1:384 globalThis.recordOwnedProduct( <- 40:3 globalThis
1:414 "before"), <- 40:33
1:424 2)}, <- 41:10
1:428 getter( <- 44:1
1:435 value){ <- 44:8 value
1:442 return  <- 45:2
1:449 value* <- 45:9 value
1:455 1* <- 45:17
1:457 globalThis.ownedCoefficient.value}, <- 45:21 globalThis
1:492 callee( <- 47:1
1:499 value){ <- 47:8 value
1:506 return  <- 48:2
1:513 value* <- 48:9 value
1:519 1* <- 48:17
1:521 globalThis.ownedCoefficient.two()}}; <- 48:21 globalThis
```

## prints {"mode":"copy"}: code

```
function retainedProductOne() {
	return 1;
}
globalThis.ownedProductChecks = {
	late(value) {
		return value * 1 * (function () {
			try { return 2; } finally {}
		})();
	},
	erased(value) {
		return value * (function () {
			try { return 1; } finally {}
		})() * 2;
	},
	copied(value) {
		var converted = value * (function () {
			try { return 1; } finally {}
		})();
		return converted * 2;
	},
	unary(value) {
		return -(value * 1 * (function () {
			try { return 2; } finally {}
		})());
	},
	length(value) {
		return value * 1 * [10, 20].length;
	},
	epsilon(value) {
		return value * 1 * Number.EPSILON;
	},
	minimum(value) {
		return value * 1 * Number.MIN_VALUE;
	},
	retained(value) {
		return value * retainedProductOne() * 2;
	},
	prefix(value) {
		return value * 1 * (function () {
			globalThis.recordOwnedProduct("before");
			return 2;
		})();
	},
	getter(value) {
		return value * 1 * globalThis.ownedCoefficient.value;
	},
	callee(value) {
		return value * 1 * globalThis.ownedCoefficient.two();
	}
};

```
