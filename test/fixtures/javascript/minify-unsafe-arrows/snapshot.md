## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] function[12,20] ([21,22] name[22,23] )[23,24] {[25,26] return[28,34] name[35,36] +/-[37,38] num[39,40] ;[40,41] }[42,43] ;[43,44] var[45,48] name[49,59] =[60,61] name[62,67] function[68,76] ([77,78] name[78,79] )[79,80] {[81,82] return[84,90] name[91,92] *[93,94] num[95,96] ;[96,97] }[98,99] ;[99,100] var[101,104] name[105,114] =[115,116] function[117,125] ([126,127] )[127,128] {[129,130] return[132,138] this[139,143] .[143,144] name[144,149] ;[149,150] }[151,152] ;[152,153] var[154,157] name[158,172] =[173,174] function[175,183] ([184,185] )[185,186] {[187,188] return[190,196] name[197,206] .[206,207] name[207,213] ;[213,214] }[215,216] ;[216,217] var[218,221] name[222,227] =[228,229] function[230,238] name[239,244] ([244,245] name[245,246] )[246,247] {[248,249] return[251,257] name[258,259] </>/<=/>=[260,261] num[262,263] ?[264,265] name[266,271] ([271,272] name[272,273] +/-[274,275] num[276,277] )[277,278] +/-[279,280] num[281,282] :[283,284] num[285,286] ;[286,287] }[288,289] ;[289,290] var[291,294] name[295,304] =[305,306] function[307,315] *[315,316] ([317,318] )[318,319] {[320,321] name[323,328] num[329,330] ;[330,331] }[332,333] ;[333,334] var[335,338] name[339,350] =[351,352] new[353,356] function[357,365] ([366,367] )[367,368] {[369,370] this[372,376] .[376,377] name[377,381] =[382,383] true[384,388] ;[388,389] }[390,391] ([391,392] )[392,393] ;[393,394] var[395,398] name[399,405] =[406,407] {[408,409] name[411,416] :[416,417] num[418,419] ,[419,420] name[422,426] ([426,427] )[427,428] {[429,430] return[433,439] this[440,444] .[444,445] name[445,450] ;[450,451] }[453,454] ,[454,455] name[457,460] ([460,461] name[461,462] )[462,463] {[464,465] return[468,474] name[475,476] +/-[477,478] num[479,480] ;[480,481] }[483,484] ,[484,485] name[487,492] :[492,493] function[494,502] ([503,504] name[504,505] )[505,506] {[507,508] return[511,517] name[518,519] *[520,521] num[522,523] ;[523,524] }[526,527] ,[527,528] name[530,533] name[534,538] ([538,539] )[539,540] {[541,542] return[545,551] num[552,553] ;[553,554] }[556,557] }[558,559] ;[559,560] class[561,566] name[567,571] {[572,573] name[575,580] ([580,581] )[581,582] {[583,584] return[587,593] string[594,600|595,599]="base" ;[600,601] }[603,604] }[605,606] class[607,612] name[613,618] extends[619,626] name[627,631] {[632,633] name[635,640] ([640,641] )[641,642] {[643,644] return[647,653] string[654,665|655,664]="child of " +/-[666,667] super[668,673] .[673,674] name[674,679] ([679,680] )[680,681] ;[681,682] }[684,685] }[686,687] name[688,695] .[695,696] name[696,699] ([699,700] name[700,705] ([705,706] num[706,707] )[707,708] )[708,709] ;[709,710] name[711,721] ([721,722] num[722,723] )[723,724] .[724,725] name[725,729] ([729,730] ([730,731] name[731,736] )[736,737] =>[738,740] name[741,748] .[748,749] name[749,752] ([752,753] string[753,760|754,759]="async" ,[760,761] name[762,767] )[767,768] )[768,769] ;[769,770] name[771,778] .[778,779] name[779,782] ([782,783] name[783,792] .[792,793] name[793,797] ([797,798] {[798,799] name[800,805] :[805,806] string[807,813|808,812]="this" }[814,815] )[815,816] ,[816,817] name[818,832] ([832,833] num[833,834] ,[834,835] num[836,837] ,[837,838] num[839,840] )[840,841] )[841,842] ;[842,843] name[844,851] .[851,852] name[852,855] ([855,856] name[856,861] ([861,862] num[862,863] )[863,864] ,[864,865] name[866,875] ([875,876] )[876,877] .[877,878] name[878,882] ([882,883] )[883,884] .[884,885] name[885,890] ,[890,891] name[892,903] .[903,904] name[904,908] )[908,909] ;[909,910] name[911,918] .[918,919] name[919,922] ([922,923] name[923,929] .[929,930] name[930,934] ([934,935] )[935,936] ,[936,937] name[938,944] .[944,945] name[945,948] ([948,949] num[949,950] )[950,951] ,[951,952] name[953,959] .[959,960] name[960,965] ([965,966] num[966,967] )[967,968] ,[968,969] name[970,976] .[976,977] name[977,981] )[981,982] ;[982,983] name[984,991] .[991,992] name[992,995] ([995,996] new[996,999] name[1000,1005] ([1005,1006] )[1006,1007] .[1007,1008] name[1008,1013] ([1013,1014] )[1014,1015] )[1015,1016] ;[1016,1017] end=1018
```

## parses: tree

```
Program[0,1018] sourceType="module"
  body[0]: VariableDeclaration[0,44] kind="var"
    declarations: VariableDeclarator[4,43]
      id: Identifier[4,9] name="plain"
      init: FunctionExpression[12,43]
        params: Identifier[22,23] name="x"
        body: BlockStatement[25,43]
          body: ReturnStatement[28,41]
            argument: BinaryExpression[35,40] operator="+"
              left: Identifier[35,36] name="x"
              right: Literal[39,40] value=1 raw="1"
  body[1]: VariableDeclaration[45,100] kind="var"
    declarations: VariableDeclarator[49,99]
      id: Identifier[49,59] name="asyncPlain"
      init: FunctionExpression[62,99] async
        params: Identifier[78,79] name="x"
        body: BlockStatement[81,99]
          body: ReturnStatement[84,97]
            argument: BinaryExpression[91,96] operator="*"
              left: Identifier[91,92] name="x"
              right: Literal[95,96] value=2 raw="2"
  body[2]: VariableDeclaration[101,153] kind="var"
    declarations: VariableDeclarator[105,152]
      id: Identifier[105,114] name="readsThis"
      init: FunctionExpression[117,152]
        body: BlockStatement[129,152]
          body: ReturnStatement[132,150]
            argument: MemberExpression[139,149]
              object: ThisExpression[139,143]
              property: Identifier[144,149] name="value"
  body[3]: VariableDeclaration[154,217] kind="var"
    declarations: VariableDeclarator[158,216]
      id: Identifier[158,172] name="readsArguments"
      init: FunctionExpression[175,216]
        body: BlockStatement[187,216]
          body: ReturnStatement[190,214]
            argument: MemberExpression[197,213]
              object: Identifier[197,206] name="arguments"
              property: Identifier[207,213] name="length"
  body[4]: VariableDeclaration[218,290] kind="var"
    declarations: VariableDeclarator[222,289]
      id: Identifier[222,227] name="named"
      init: FunctionExpression[230,289]
        id: Identifier[239,244] name="count"
        params: Identifier[245,246] name="n"
        body: BlockStatement[248,289]
          body: ReturnStatement[251,287]
            argument: ConditionalExpression[258,286]
              test: BinaryExpression[258,263] operator=">"
                left: Identifier[258,259] name="n"
                right: Literal[262,263] value=0 raw="0"
              consequent: BinaryExpression[266,282] operator="+"
                left: CallExpression[266,278]
                  callee: Identifier[266,271] name="count"
                  arguments: BinaryExpression[272,277] operator="-"
                    left: Identifier[272,273] name="n"
                    right: Literal[276,277] value=1 raw="1"
                right: Literal[281,282] value=1 raw="1"
              alternate: Literal[285,286] value=0 raw="0"
  body[5]: VariableDeclaration[291,334] kind="var"
    declarations: VariableDeclarator[295,333]
      id: Identifier[295,304] name="generator"
      init: FunctionExpression[307,333] generator
        body: BlockStatement[320,333]
          body: ExpressionStatement[323,331]
            expression: YieldExpression[323,330]
              argument: Literal[329,330] value=1 raw="1"
  body[6]: VariableDeclaration[335,394] kind="var"
    declarations: VariableDeclarator[339,393]
      id: Identifier[339,350] name="constructed"
      init: NewExpression[353,393]
        callee: FunctionExpression[357,391]
          body: BlockStatement[369,391]
            body: ExpressionStatement[372,389]
              expression: AssignmentExpression[372,388] operator="="
                left: MemberExpression[372,381]
                  object: ThisExpression[372,376]
                  property: Identifier[377,381] name="made"
                right: Literal[384,388] value=true raw="true"
  body[7]: VariableDeclaration[395,560] kind="var"
    declarations: VariableDeclarator[399,559]
      id: Identifier[399,405] name="object"
      init: ObjectExpression[408,559]
        properties[0]: Property[411,419] kind="init"
          key: Identifier[411,416] name="value"
          value: Literal[418,419] value=3 raw="3"
        properties[1]: Property[422,454] method kind="init"
          key: Identifier[422,426] name="read"
          value: FunctionExpression[426,454]
            body: BlockStatement[429,454]
              body: ReturnStatement[433,451]
                argument: MemberExpression[440,450]
                  object: ThisExpression[440,444]
                  property: Identifier[445,450] name="value"
        properties[2]: Property[457,484] method kind="init"
          key: Identifier[457,460] name="add"
          value: FunctionExpression[460,484]
            params: Identifier[461,462] name="x"
            body: BlockStatement[464,484]
              body: ReturnStatement[468,481]
                argument: BinaryExpression[475,480] operator="+"
                  left: Identifier[475,476] name="x"
                  right: Literal[479,480] value=1 raw="1"
        properties[3]: Property[487,527] kind="init"
          key: Identifier[487,492] name="twice"
          value: FunctionExpression[494,527]
            params: Identifier[504,505] name="x"
            body: BlockStatement[507,527]
              body: ReturnStatement[511,524]
                argument: BinaryExpression[518,523] operator="*"
                  left: Identifier[518,519] name="x"
                  right: Literal[522,523] value=2 raw="2"
        properties[4]: Property[530,557] kind="get"
          key: Identifier[534,538] name="size"
          value: FunctionExpression[538,557]
            body: BlockStatement[541,557]
              body: ReturnStatement[545,554]
                argument: Literal[552,553] value=4 raw="4"
  body[8]: ClassDeclaration[561,606]
    id: Identifier[567,571] name="Base"
    body: ClassBody[572,606]
      body: MethodDefinition[575,604] kind="method"
        key: Identifier[575,580] name="label"
        value: FunctionExpression[580,604]
          body: BlockStatement[583,604]
            body: ReturnStatement[587,601]
              argument: Literal[594,600] value="base" raw="\"base\""
  body[9]: ClassDeclaration[607,687]
    id: Identifier[613,618] name="Child"
    superClass: Identifier[627,631] name="Base"
    body: ClassBody[632,687]
      body: MethodDefinition[635,685] kind="method"
        key: Identifier[635,640] name="label"
        value: FunctionExpression[640,685]
          body: BlockStatement[643,685]
            body: ReturnStatement[647,682]
              argument: BinaryExpression[654,681] operator="+"
                left: Literal[654,665] value="child of " raw="\"child of \""
                right: CallExpression[668,681]
                  callee: MemberExpression[668,679]
                    object: Super[668,673]
                    property: Identifier[674,679] name="label"
  body[10]: ExpressionStatement[688,710]
    expression: CallExpression[688,709]
      callee: MemberExpression[688,699]
        object: Identifier[688,695] name="console"
        property: Identifier[696,699] name="log"
      arguments: CallExpression[700,708]
        callee: Identifier[700,705] name="plain"
        arguments: Literal[706,707] value=1 raw="1"
  body[11]: ExpressionStatement[711,770]
    expression: CallExpression[711,769]
      callee: MemberExpression[711,729]
        object: CallExpression[711,724]
          callee: Identifier[711,721] name="asyncPlain"
          arguments: Literal[722,723] value=2 raw="2"
        property: Identifier[725,729] name="then"
      arguments: ArrowFunctionExpression[730,768] expression
        params: Identifier[731,736] name="value"
        body: CallExpression[741,768]
          callee: MemberExpression[741,752]
            object: Identifier[741,748] name="console"
            property: Identifier[749,752] name="log"
          arguments[0]: Literal[753,760] value="async" raw="\"async\""
          arguments[1]: Identifier[762,767] name="value"
  body[12]: ExpressionStatement[771,843]
    expression: CallExpression[771,842]
      callee: MemberExpression[771,782]
        object: Identifier[771,778] name="console"
        property: Identifier[779,782] name="log"
      arguments[0]: CallExpression[783,816]
        callee: MemberExpression[783,797]
          object: Identifier[783,792] name="readsThis"
          property: Identifier[793,797] name="call"
        arguments: ObjectExpression[798,815]
          properties: Property[800,813] kind="init"
            key: Identifier[800,805] name="value"
            value: Literal[807,813] value="this" raw="\"this\""
      arguments[1]: CallExpression[818,841]
        callee: Identifier[818,832] name="readsArguments"
        arguments[0]: Literal[833,834] value=1 raw="1"
        arguments[1]: Literal[836,837] value=2 raw="2"
        arguments[2]: Literal[839,840] value=3 raw="3"
  body[13]: ExpressionStatement[844,910]
    expression: CallExpression[844,909]
      callee: MemberExpression[844,855]
        object: Identifier[844,851] name="console"
        property: Identifier[852,855] name="log"
      arguments[0]: CallExpression[856,864]
        callee: Identifier[856,861] name="named"
        arguments: Literal[862,863] value=3 raw="3"
      arguments[1]: MemberExpression[866,890]
        object: CallExpression[866,884]
          callee: MemberExpression[866,882]
            object: CallExpression[866,877]
              callee: Identifier[866,875] name="generator"
            property: Identifier[878,882] name="next"
        property: Identifier[885,890] name="value"
      arguments[2]: MemberExpression[892,908]
        object: Identifier[892,903] name="constructed"
        property: Identifier[904,908] name="made"
  body[14]: ExpressionStatement[911,983]
    expression: CallExpression[911,982]
      callee: MemberExpression[911,922]
        object: Identifier[911,918] name="console"
        property: Identifier[919,922] name="log"
      arguments[0]: CallExpression[923,936]
        callee: MemberExpression[923,934]
          object: Identifier[923,929] name="object"
          property: Identifier[930,934] name="read"
      arguments[1]: CallExpression[938,951]
        callee: MemberExpression[938,948]
          object: Identifier[938,944] name="object"
          property: Identifier[945,948] name="add"
        arguments: Literal[949,950] value=1 raw="1"
      arguments[2]: CallExpression[953,968]
        callee: MemberExpression[953,965]
          object: Identifier[953,959] name="object"
          property: Identifier[960,965] name="twice"
        arguments: Literal[966,967] value=2 raw="2"
      arguments[3]: MemberExpression[970,981]
        object: Identifier[970,976] name="object"
        property: Identifier[977,981] name="size"
  body[15]: ExpressionStatement[984,1017]
    expression: CallExpression[984,1016]
      callee: MemberExpression[984,995]
        object: Identifier[984,991] name="console"
        property: Identifier[992,995] name="log"
      arguments: CallExpression[996,1015]
        callee: MemberExpression[996,1013]
          object: NewExpression[996,1007]
            callee: Identifier[1000,1005] name="Child"
          property: Identifier[1008,1013] name="label"
```

## prints {"mode":"beautify"}: code

```
var plain =
  function(x) {
    return x + 1;
  };
var asyncPlain =
  async function(x) {
    return x * 2;
  };
var readsThis =
  function() {
    return this.value;
  };
var readsArguments =
  function() {
    return arguments.length;
  };
var named =
  function count(n) {
    return n > 0 ? count(n - 1) + 1 : 0;
  };
var generator =
  function*() {
    yield 1;
  };
var constructed =
  new function() {
    this.made = true;
  };
var object =
  {
    value: 3,
    read() {
      return this.value;
    },
    add(x) {
      return x + 1;
    },
    twice: function(x) {
      return x * 2;
    },
    get size() {
      return 4;
    }
  };
class Base {
  label() {
    return "base";
  }
}
class Child extends Base {
  label() {
    return "child of " + super.label();
  }
}
console.log(plain(1));
asyncPlain(2).then(value => console.log("async", value));
console.log(readsThis.call({ value: "this" }), readsArguments(1, 2, 3));
console.log(named(3), generator().next().value, constructed.made);
console.log(object.read(), object.add(1), object.twice(2), object.size);
console.log((new Child).label());
```

## prints {"mode":"minify"}: code

```
var plain=function(x){return x+1};var asyncPlain=async function(x){return x*2};var readsThis=function(){return this.value};var readsArguments=function(){return arguments.length};var named=function count(n){return n>0?count(n-1)+1:0};var generator=function*(){yield 1};var constructed=new function(){this.made=true};var object={value:3,read(){return this.value},add(x){return x+1},twice:function(x){return x*2},get size(){return 4}};class Base{label(){return"base"}}class Child extends Base{label(){return"child of "+super.label()}}console.log(plain(1));asyncPlain(2).then(value=>console.log("async",value));console.log(readsThis.call({value:"this"}),readsArguments(1,2,3));console.log(named(3),generator().next().value,constructed.made);console.log(object.read(),object.add(1),object.twice(2),object.size);console.log((new Child).label());
```

## prints {"mode":"minify","compress":{"unsafe_arrows":true,"ecma":2015},"mangle":false}: code

```
var plain=x=>x+1,asyncPlain=async x=>x*2,readsThis=function(){return this.value},readsArguments=function(){return arguments.length},named=function count(n){return n>0?count(n-1)+1:0},generator=function*(){yield 1},constructed=new function(){this.made=!0},object={value:3,read(){return this.value},add:x=>x+1,twice:x=>x*2,get size(){return 4}};class Base{label(){return"base"}}class Child extends Base{label(){return"child of "+super.label()}}console.log(plain(1)),asyncPlain(2).then(value=>console.log("async",value)),console.log(readsThis.call({value:"this"}),readsArguments(1,2,3)),console.log(named(3),generator().next().value,constructed.made),console.log(object.read(),object.add(1),object.twice(2),object.size),console.log((new Child).label());
```

## prints {"mode":"copy"}: code

```
var plain = function (x) {
	return x + 1;
};
var asyncPlain = async function (x) {
	return x * 2;
};
var readsThis = function () {
	return this.value;
};
var readsArguments = function () {
	return arguments.length;
};
var named = function count(n) {
	return n > 0 ? count(n - 1) + 1 : 0;
};
var generator = function* () {
	yield 1;
};
var constructed = new function () {
	this.made = true;
}();
var object = {
	value: 3,
	read() {
		return this.value;
	},
	add(x) {
		return x + 1;
	},
	twice: function (x) {
		return x * 2;
	},
	get size() {
		return 4;
	}
};
class Base {
	label() {
		return "base";
	}
}
class Child extends Base {
	label() {
		return "child of " + super.label();
	}
}
console.log(plain(1));
asyncPlain(2).then((value) => console.log("async", value));
console.log(readsThis.call({ value: "this" }), readsArguments(1, 2, 3));
console.log(named(3), generator().next().value, constructed.made);
console.log(object.read(), object.add(1), object.twice(2), object.size);
console.log(new Child().label());

```
