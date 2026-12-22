## tokenizes: tokens

```
function[0,8] name[9,20] ([20,21] )[21,22] {[23,24] return[26,32] num[33,34] ;[34,35] }[36,37] function[38,46] name[47,58] ([58,59] )[59,60] {[61,62] return[64,70] num[71,72] ;[72,73] }[74,75] function[76,84] name[85,97] ([97,98] )[98,99] {[100,101] return[103,109] num[110,111] ;[111,112] }[113,114] name[115,125] .[125,126] name[126,149] =[150,151] {[152,153] name[155,159] ([159,160] name[160,165] )[165,166] {[167,168] return[171,177] name[178,183] *[184,185] name[186,197] ([197,198] )[198,199] *[200,201] name[202,213] ([213,214] )[214,215] ;[215,216] }[218,219] ,[219,220] name[222,230] ([230,231] name[231,236] )[236,237] {[238,239] return[242,248] name[249,260] ([260,261] )[261,262] *[263,264] ([265,266] name[266,277] ([277,278] )[278,279] *[280,281] name[282,287] )[287,288] ;[288,289] }[291,292] ,[292,293] name[295,300] ([300,301] name[301,306] )[306,307] {[308,309] return[312,318] name[319,324] *[325,326] ([327,328] name[328,339] ([339,340] )[340,341] *[342,343] name[344,355] ([355,356] )[356,357] )[357,358] ;[358,359] }[361,362] ,[362,363] name[365,373] ([373,374] name[374,379] )[379,380] {[381,382] return[385,391] name[392,397] *[398,399] name[400,411] ([411,412] )[412,413] *[414,415] num[416,417] ;[417,418] }[420,421] ,[421,422] name[424,433] ([433,434] name[434,439] )[439,440] {[441,442] return[445,451] name[452,457] *[458,459] num[460,461] *[462,463] name[464,475] ([475,476] )[476,477] ;[477,478] }[480,481] ,[481,482] name[484,492] ([492,493] name[493,498] )[498,499] {[500,501] return[504,510] name[511,522] ([522,523] )[523,524] *[525,526] ([527,528] num[528,529] *[530,531] name[532,537] )[537,538] ;[538,539] }[541,542] ,[542,543] name[545,558] ([558,559] )[559,560] {[561,562] return[565,571] name[572,583] ([583,584] )[584,585] *[586,587] num[588,589] ;[589,590] }[592,593] ,[593,594] name[596,607] ([607,608] )[608,609] {[610,611] return[614,620] name[621,632] ([632,633] )[633,634] *[635,636] num[637,638] ;[638,639] }[641,642] ,[642,643] name[645,655] ([655,656] )[656,657] {[658,659] return[662,668] name[669,680] ([680,681] )[681,682] *[683,684] name[685,696] ([696,697] )[697,698] ;[698,699] }[701,702] ,[702,703] name[705,717] ([717,718] name[718,723] )[723,724] {[725,726] return[729,735] ([736,737] ([737,738] name[738,743] *[744,745] name[746,757] ([757,758] )[758,759] )[759,760] /[761,762] num[763,764] )[764,765] /[766,767] num[768,769] ;[769,770] }[772,773] ,[773,774] name[776,782] ([782,783] name[783,788] )[788,789] {[790,791] return[794,800] ([801,802] ([802,803] name[803,808] *[809,810] num[811,812] )[812,813] /[814,815] num[816,817] )[817,818] /[819,820] num[821,822] ;[822,823] }[825,826] ,[826,827] name[829,838] ([838,839] name[839,844] )[844,845] {[846,847] return[850,856] name[857,868] ([868,869] )[869,870] *[871,872] ([873,874] ([874,875] name[875,880] *[881,882] name[883,894] ([894,895] )[895,896] )[896,897] /[898,899] num[900,901] )[901,902] ;[902,903] }[905,906] ,[906,907] name[909,920] ([920,921] name[921,926] )[926,927] {[928,929] return[932,938] name[939,944] +/-[945,946] name[947,959] ([959,960] )[960,961] +/-[962,963] num[964,965] ;[965,966] }[968,969] }[970,971] ;[971,972] end=973
```

## parses: tree

```
Program[0,973] sourceType="module"
  body[0]: FunctionDeclaration[0,37]
    id: Identifier[9,20] name="identityOne"
    body: BlockStatement[23,37]
      body: ReturnStatement[26,35]
        argument: Literal[33,34] value=1 raw="1"
  body[1]: FunctionDeclaration[38,75]
    id: Identifier[47,58] name="identityTwo"
    body: BlockStatement[61,75]
      body: ReturnStatement[64,73]
        argument: Literal[71,72] value=2 raw="2"
  body[2]: FunctionDeclaration[76,114]
    id: Identifier[85,97] name="identityZero"
    body: BlockStatement[100,114]
      body: ReturnStatement[103,112]
        argument: Literal[110,111] value=0 raw="0"
  body[3]: ExpressionStatement[115,972]
    expression: AssignmentExpression[115,971] operator="="
      left: MemberExpression[115,149]
        object: Identifier[115,125] name="globalThis"
        property: Identifier[126,149] name="numericIdentityContexts"
      right: ObjectExpression[152,971]
        properties[0]: Property[155,219] method kind="init"
          key: Identifier[155,159] name="left"
          value: FunctionExpression[159,219]
            params: Identifier[160,165] name="value"
            body: BlockStatement[167,219]
              body: ReturnStatement[171,216]
                argument: BinaryExpression[178,215] operator="*"
                  left: BinaryExpression[178,199] operator="*"
                    left: Identifier[178,183] name="value"
                    right: CallExpression[186,199]
                      callee: Identifier[186,197] name="identityOne"
                  right: CallExpression[202,215]
                    callee: Identifier[202,213] name="identityOne"
        properties[1]: Property[222,292] method kind="init"
          key: Identifier[222,230] name="mirrored"
          value: FunctionExpression[230,292]
            params: Identifier[231,236] name="value"
            body: BlockStatement[238,292]
              body: ReturnStatement[242,289]
                argument: BinaryExpression[249,288] operator="*"
                  left: CallExpression[249,262]
                    callee: Identifier[249,260] name="identityOne"
                  right: BinaryExpression[266,287] operator="*"
                    left: CallExpression[266,279]
                      callee: Identifier[266,277] name="identityOne"
                    right: Identifier[282,287] name="value"
        properties[2]: Property[295,362] method kind="init"
          key: Identifier[295,300] name="right"
          value: FunctionExpression[300,362]
            params: Identifier[301,306] name="value"
            body: BlockStatement[308,362]
              body: ReturnStatement[312,359]
                argument: BinaryExpression[319,358] operator="*"
                  left: Identifier[319,324] name="value"
                  right: BinaryExpression[328,357] operator="*"
                    left: CallExpression[328,341]
                      callee: Identifier[328,339] name="identityOne"
                    right: CallExpression[344,357]
                      callee: Identifier[344,355] name="identityOne"
        properties[3]: Property[365,421] method kind="init"
          key: Identifier[365,373] name="rawOuter"
          value: FunctionExpression[373,421]
            params: Identifier[374,379] name="value"
            body: BlockStatement[381,421]
              body: ReturnStatement[385,418]
                argument: BinaryExpression[392,417] operator="*"
                  left: BinaryExpression[392,413] operator="*"
                    left: Identifier[392,397] name="value"
                    right: CallExpression[400,413]
                      callee: Identifier[400,411] name="identityOne"
                  right: Literal[416,417] value=1 raw="1"
        properties[4]: Property[424,481] method kind="init"
          key: Identifier[424,433] name="callOuter"
          value: FunctionExpression[433,481]
            params: Identifier[434,439] name="value"
            body: BlockStatement[441,481]
              body: ReturnStatement[445,478]
                argument: BinaryExpression[452,477] operator="*"
                  left: BinaryExpression[452,461] operator="*"
                    left: Identifier[452,457] name="value"
                    right: Literal[460,461] value=1 raw="1"
                  right: CallExpression[464,477]
                    callee: Identifier[464,475] name="identityOne"
        properties[5]: Property[484,542] method kind="init"
          key: Identifier[484,492] name="rawInner"
          value: FunctionExpression[492,542]
            params: Identifier[493,498] name="value"
            body: BlockStatement[500,542]
              body: ReturnStatement[504,539]
                argument: BinaryExpression[511,538] operator="*"
                  left: CallExpression[511,524]
                    callee: Identifier[511,522] name="identityOne"
                  right: BinaryExpression[528,537] operator="*"
                    left: Literal[528,529] value=1 raw="1"
                    right: Identifier[532,537] name="value"
        properties[6]: Property[545,593] method kind="init"
          key: Identifier[545,558] name="constantInput"
          value: FunctionExpression[558,593]
            body: BlockStatement[561,593]
              body: ReturnStatement[565,590]
                argument: BinaryExpression[572,589] operator="*"
                  left: CallExpression[572,585]
                    callee: Identifier[572,583] name="identityOne"
                  right: Literal[588,589] value=1 raw="1"
        properties[7]: Property[596,642] method kind="init"
          key: Identifier[596,607] name="constantTwo"
          value: FunctionExpression[607,642]
            body: BlockStatement[610,642]
              body: ReturnStatement[614,639]
                argument: BinaryExpression[621,638] operator="*"
                  left: CallExpression[621,634]
                    callee: Identifier[621,632] name="identityOne"
                  right: Literal[637,638] value=2 raw="2"
        properties[8]: Property[645,702] method kind="init"
          key: Identifier[645,655] name="siblingTwo"
          value: FunctionExpression[655,702]
            body: BlockStatement[658,702]
              body: ReturnStatement[662,699]
                argument: BinaryExpression[669,698] operator="*"
                  left: CallExpression[669,682]
                    callee: Identifier[669,680] name="identityOne"
                  right: CallExpression[685,698]
                    callee: Identifier[685,696] name="identityTwo"
        properties[9]: Property[705,773] method kind="init"
          key: Identifier[705,717] name="publishedTwo"
          value: FunctionExpression[717,773]
            params: Identifier[718,723] name="value"
            body: BlockStatement[725,773]
              body: ReturnStatement[729,770]
                argument: BinaryExpression[736,769] operator="/"
                  left: BinaryExpression[737,764] operator="/"
                    left: BinaryExpression[738,759] operator="*"
                      left: Identifier[738,743] name="value"
                      right: CallExpression[746,759]
                        callee: Identifier[746,757] name="identityTwo"
                    right: Literal[763,764] value=1 raw="1"
                  right: Literal[768,769] value=1 raw="1"
        properties[10]: Property[776,826] method kind="init"
          key: Identifier[776,782] name="rawTwo"
          value: FunctionExpression[782,826]
            params: Identifier[783,788] name="value"
            body: BlockStatement[790,826]
              body: ReturnStatement[794,823]
                argument: BinaryExpression[801,822] operator="/"
                  left: BinaryExpression[802,817] operator="/"
                    left: BinaryExpression[803,812] operator="*"
                      left: Identifier[803,808] name="value"
                      right: Literal[811,812] value=2 raw="2"
                    right: Literal[816,817] value=1 raw="1"
                  right: Literal[821,822] value=1 raw="1"
        properties[11]: Property[829,906] method kind="init"
          key: Identifier[829,838] name="outerCall"
          value: FunctionExpression[838,906]
            params: Identifier[839,844] name="value"
            body: BlockStatement[846,906]
              body: ReturnStatement[850,903]
                argument: BinaryExpression[857,902] operator="*"
                  left: CallExpression[857,870]
                    callee: Identifier[857,868] name="identityOne"
                  right: BinaryExpression[874,901] operator="/"
                    left: BinaryExpression[875,896] operator="*"
                      left: Identifier[875,880] name="value"
                      right: CallExpression[883,896]
                        callee: Identifier[883,894] name="identityTwo"
                    right: Literal[900,901] value=1 raw="1"
        properties[12]: Property[909,969] method kind="init"
          key: Identifier[909,920] name="subtraction"
          value: FunctionExpression[920,969]
            params: Identifier[921,926] name="value"
            body: BlockStatement[928,969]
              body: ReturnStatement[932,966]
                argument: BinaryExpression[939,965] operator="-"
                  left: BinaryExpression[939,961] operator="-"
                    left: Identifier[939,944] name="value"
                    right: CallExpression[947,961]
                      callee: Identifier[947,959] name="identityZero"
                  right: Literal[964,965] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function identityOne() {
  return 1;
}
function identityTwo() {
  return 2;
}
function identityZero() {
  return 0;
}
globalThis.numericIdentityContexts = {
  left(value) {
    return value * identityOne() * identityOne();
  },
  mirrored(value) {
    return identityOne() * (identityOne() * value);
  },
  right(value) {
    return value * (identityOne() * identityOne());
  },
  rawOuter(value) {
    return value * identityOne() * 1;
  },
  callOuter(value) {
    return value * 1 * identityOne();
  },
  rawInner(value) {
    return identityOne() * (1 * value);
  },
  constantInput() {
    return identityOne() * 1;
  },
  constantTwo() {
    return identityOne() * 2;
  },
  siblingTwo() {
    return identityOne() * identityTwo();
  },
  publishedTwo(value) {
    return value * identityTwo() / 1 / 1;
  },
  rawTwo(value) {
    return value * 2 / 1 / 1;
  },
  outerCall(value) {
    return identityOne() * (value * identityTwo() / 1);
  },
  subtraction(value) {
    return value - identityZero() - 0;
  },
};
```

## prints {"mode":"minify"}: code

```
function identityOne(){return 1}function identityTwo(){return 2}function identityZero(){return 0}globalThis.numericIdentityContexts={left(value){return value*identityOne()*identityOne()},mirrored(value){return identityOne()*(identityOne()*value)},right(value){return value*(identityOne()*identityOne())},rawOuter(value){return value*identityOne()*1},callOuter(value){return value*1*identityOne()},rawInner(value){return identityOne()*(1*value)},constantInput(){return identityOne()*1},constantTwo(){return identityOne()*2},siblingTwo(){return identityOne()*identityTwo()},publishedTwo(value){return value*identityTwo()/1/1},rawTwo(value){return value*2/1/1},outerCall(value){return identityOne()*(value*identityTwo()/1)},subtraction(value){return value-identityZero()-0}};
```

## prints {"mode":"minify","sourceType":"script","module":false,"mangle":false,"compress":{"toplevel":true}}: code

```
function identityOne(){return 1}function identityZero(){return 0}globalThis.numericIdentityContexts={left(value){return value*identityOne()*identityOne()},mirrored(value){return identityOne()*(identityOne()*value)},right(value){return identityOne()*identityOne()*value},rawOuter(value){return value*identityOne()*1},callOuter(value){return value*1*identityOne()},rawInner(value){return identityOne()*(1*value)},constantInput(){return identityOne()*1},constantTwo(){return identityOne()*2},siblingTwo(){return identityOne()*2},publishedTwo(value){return value*2},rawTwo(value){return value*2},outerCall(value){return identityOne()*(value*2)},subtraction(value){return value-identityZero()-0}};
```

## prints {"mode":"minify","sourceType":"script","module":false,"mangle":true,"compress":{"toplevel":true}}: code

```
function identityOne(){return 1}function identityZero(){return 0}globalThis.numericIdentityContexts={left(e){return e*identityOne()*identityOne()},mirrored(e){return identityOne()*(identityOne()*e)},right(e){return identityOne()*identityOne()*e},rawOuter(e){return e*identityOne()*1},callOuter(e){return e*1*identityOne()},rawInner(e){return identityOne()*(1*e)},constantInput(){return identityOne()*1},constantTwo(){return identityOne()*2},siblingTwo(){return identityOne()*2},publishedTwo(e){return e*2},rawTwo(e){return e*2},outerCall(e){return identityOne()*(e*2)},subtraction(e){return e-identityZero()-0}};
```

## prints {"mode":"minify","sourceType":"module","module":false,"mangle":false,"compress":{"toplevel":true}}: code

```
function identityOne(){return 1}function identityZero(){return 0}globalThis.numericIdentityContexts={left(value){return value*identityOne()*identityOne()},mirrored(value){return identityOne()*(identityOne()*value)},right(value){return identityOne()*identityOne()*value},rawOuter(value){return value*identityOne()*1},callOuter(value){return value*1*identityOne()},rawInner(value){return identityOne()*(1*value)},constantInput(){return identityOne()*1},constantTwo(){return identityOne()*2},siblingTwo(){return identityOne()*2},publishedTwo(value){return value*2},rawTwo(value){return value*2},outerCall(value){return identityOne()*(value*2)},subtraction(value){return value-identityZero()-0}};
```

## prints {"mode":"minify","sourceType":"module","module":false,"mangle":true,"compress":{"toplevel":true}}: code

```
function e(){return 1}function t(){return 0}globalThis.numericIdentityContexts={left(t){return t*e()*e()},mirrored(t){return e()*(e()*t)},right(t){return e()*e()*t},rawOuter(t){return t*e()*1},callOuter(t){return t*1*e()},rawInner(t){return e()*(1*t)},constantInput(){return e()*1},constantTwo(){return e()*2},siblingTwo(){return e()*2},publishedTwo(e){return e*2},rawTwo(e){return e*2},outerCall(t){return e()*(t*2)},subtraction(e){return e-t()-0}};
```

## prints {"mode":"copy"}: code

```
function identityOne() {
	return 1;
}
function identityTwo() {
	return 2;
}
function identityZero() {
	return 0;
}
globalThis.numericIdentityContexts = {
	left(value) {
		return value * identityOne() * identityOne();
	},
	mirrored(value) {
		return identityOne() * (identityOne() * value);
	},
	right(value) {
		return value * (identityOne() * identityOne());
	},
	rawOuter(value) {
		return value * identityOne() * 1;
	},
	callOuter(value) {
		return value * 1 * identityOne();
	},
	rawInner(value) {
		return identityOne() * (1 * value);
	},
	constantInput() {
		return identityOne() * 1;
	},
	constantTwo() {
		return identityOne() * 2;
	},
	siblingTwo() {
		return identityOne() * identityTwo();
	},
	publishedTwo(value) {
		return ((value * identityTwo()) / 1) / 1;
	},
	rawTwo(value) {
		return ((value * 2) / 1) / 1;
	},
	outerCall(value) {
		return identityOne() * ((value * identityTwo()) / 1);
	},
	subtraction(value) {
		return value - identityZero() - 0;
	}
};

```
