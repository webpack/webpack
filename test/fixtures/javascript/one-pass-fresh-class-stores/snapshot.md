## tokenizes: tokens

```
comment[0,72|2,72|0,2]// comment[73,91|75,91|73,75]// var[92,95] name[96,99] =[100,101] [[102,103] ][103,104] ;[104,105] class[106,111] name[112,118] {[119,120] }[120,121] name[122,128] .[128,129] name[129,139] =[140,141] name[142,145] .[145,146] name[146,150] ([150,151] string[151,158|152,157]="value" )[158,159] ;[159,160] comment[161,232|163,232|161,163]// class[233,238] name[239,243] {[244,245] }[245,246] name[247,251] .[251,252] name[252,253] =[254,255] num[256,257] ;[257,258] name[259,266] .[266,267] name[267,270] ([270,271] name[271,275] .[275,276] name[276,277] )[277,278] ;[278,279] class[280,285] name[286,292] {[293,294] name[296,302] name[303,306] name[307,313] ([313,314] )[314,315] {[316,317] return[320,326] string[327,335|328,334]="getter" ;[335,336] }[338,339] }[340,341] try[342,345] {[346,347] name[349,355] .[355,356] name[356,362] =[363,364] string[365,367|366,366]="" ;[367,368] }[369,370] catch[371,376] ([377,378] name[378,383] )[383,384] {[385,386] name[388,391] .[391,392] name[392,396] ([396,397] name[397,402] .[402,403] name[403,407] )[407,408] ;[408,409] }[410,411] class[412,417] name[418,424] {[425,426] name[428,434] name[435,438] name[439,444] ([444,445] name[445,450] )[450,451] {[452,453] name[456,459] .[459,460] name[460,464] ([464,465] name[465,470] )[470,471] ;[471,472] }[474,475] }[476,477] name[478,484] .[484,485] name[485,490] =[491,492] string[493,501|494,500]="stored" ;[501,502] comment[503,549|505,549|503,505]// try[550,553] {[554,555] name[557,562] .[562,563] name[563,564] =[565,566] num[567,568] ;[568,569] class[571,576] name[577,582] {[583,584] }[584,585] }[586,587] catch[588,593] ([594,595] name[595,600] )[600,601] {[602,603] name[605,608] .[608,609] name[609,613] ([613,614] name[614,619] .[619,620] name[620,624] )[624,625] ;[625,626] }[627,628] comment[629,671|631,671|629,631]// function[672,680] name[681,690] ([690,691] )[691,692] {[693,694] class[696,701] name[702,706] {[707,708] }[708,709] name[711,715] .[715,716] name[716,717] =[718,719] string[720,731|721,730]="evaluated" ;[731,732] return[734,740] name[741,745] ([745,746] string[746,754|747,753]="Read.x" )[754,755] ;[755,756] }[757,758] name[759,762] .[762,763] name[763,767] ([767,768] name[768,777] ([777,778] )[778,779] )[779,780] ;[780,781] comment[782,854|784,854|782,784]// name[855,861] .[861,862] name[862,876] ([876,877] name[877,885] .[885,886] name[886,895] ,[895,896] string[897,908|898,907]="inherited" ,[908,909] {[910,911] name[913,916] ([916,917] name[917,922] )[922,923] {[924,925] name[928,931] .[931,932] name[932,936] ([936,937] name[937,942] )[942,943] ;[943,944] }[946,947] ,[947,948] name[950,962] :[962,963] true[964,968] }[969,970] )[970,971] ;[971,972] class[973,978] name[979,987] {[988,989] }[989,990] name[991,999] .[999,1000] name[1000,1009] =[1010,1011] string[1012,1023|1013,1022]="inherited" ;[1023,1024] delete[1025,1031] name[1032,1040] .[1040,1041] name[1041,1050] .[1050,1051] name[1051,1060] ;[1060,1061] name[1062,1069] .[1069,1070] name[1070,1073] ([1073,1074] name[1074,1077] .[1077,1078] name[1078,1082] ([1082,1083] )[1083,1084] ,[1084,1085] name[1086,1092] .[1092,1093] name[1093,1099] )[1099,1100] ;[1100,1101] end=1102
```

## parses: tree

```
Program[0,1102] sourceType="module"
  body[0]: VariableDeclaration[92,105] kind="var"
    declarations: VariableDeclarator[96,104]
      id: Identifier[96,99] name="log"
      init: ArrayExpression[102,104]
  body[1]: ClassDeclaration[106,121]
    id: Identifier[112,118] name="Unused"
    body: ClassBody[119,121]
  body[2]: ExpressionStatement[122,160]
    expression: AssignmentExpression[122,159] operator="="
      left: MemberExpression[122,139]
        object: Identifier[122,128] name="Unused"
        property: Identifier[129,139] name="staticProp"
      right: CallExpression[142,159]
        callee: MemberExpression[142,150]
          object: Identifier[142,145] name="log"
          property: Identifier[146,150] name="push"
        arguments: Literal[151,158] value="value" raw="\"value\""
  body[3]: ClassDeclaration[233,246]
    id: Identifier[239,243] name="Read"
    body: ClassBody[244,246]
  body[4]: ExpressionStatement[247,258]
    expression: AssignmentExpression[247,257] operator="="
      left: MemberExpression[247,253]
        object: Identifier[247,251] name="Read"
        property: Identifier[252,253] name="p"
      right: Literal[256,257] value=1 raw="1"
  body[5]: ExpressionStatement[259,279]
    expression: CallExpression[259,278]
      callee: MemberExpression[259,270]
        object: Identifier[259,266] name="console"
        property: Identifier[267,270] name="log"
      arguments: MemberExpression[271,277]
        object: Identifier[271,275] name="Read"
        property: Identifier[276,277] name="p"
  body[6]: ClassDeclaration[280,341]
    id: Identifier[286,292] name="Getter"
    body: ClassBody[293,341]
      body: MethodDefinition[296,339] static kind="get"
        key: Identifier[307,313] name="danger"
        value: FunctionExpression[313,339]
          body: BlockStatement[316,339]
            body: ReturnStatement[320,336]
              argument: Literal[327,335] value="getter" raw="\"getter\""
  body[7]: TryStatement[342,411]
    block: BlockStatement[346,370]
      body: ExpressionStatement[349,368]
        expression: AssignmentExpression[349,367] operator="="
          left: MemberExpression[349,362]
            object: Identifier[349,355] name="Getter"
            property: Identifier[356,362] name="danger"
          right: Literal[365,367] raw="\"\""
    handler: CatchClause[371,411]
      param: Identifier[378,383] name="error"
      body: BlockStatement[385,411]
        body: ExpressionStatement[388,409]
          expression: CallExpression[388,408]
            callee: MemberExpression[388,396]
              object: Identifier[388,391] name="log"
              property: Identifier[392,396] name="push"
            arguments: MemberExpression[397,407]
              object: Identifier[397,402] name="error"
              property: Identifier[403,407] name="name"
  body[8]: ClassDeclaration[412,477]
    id: Identifier[418,424] name="Setter"
    body: ClassBody[425,477]
      body: MethodDefinition[428,475] static kind="set"
        key: Identifier[439,444] name="value"
        value: FunctionExpression[444,475]
          params: Identifier[445,450] name="value"
          body: BlockStatement[452,475]
            body: ExpressionStatement[456,472]
              expression: CallExpression[456,471]
                callee: MemberExpression[456,464]
                  object: Identifier[456,459] name="log"
                  property: Identifier[460,464] name="push"
                arguments: Identifier[465,470] name="value"
  body[9]: ExpressionStatement[478,502]
    expression: AssignmentExpression[478,501] operator="="
      left: MemberExpression[478,490]
        object: Identifier[478,484] name="Setter"
        property: Identifier[485,490] name="value"
      right: Literal[493,501] value="stored" raw="\"stored\""
  body[10]: TryStatement[550,628]
    block: BlockStatement[554,587]
      body[0]: ExpressionStatement[557,569]
        expression: AssignmentExpression[557,568] operator="="
          left: MemberExpression[557,564]
            object: Identifier[557,562] name="Early"
            property: Identifier[563,564] name="p"
          right: Literal[567,568] value=1 raw="1"
      body[1]: ClassDeclaration[571,585]
        id: Identifier[577,582] name="Early"
        body: ClassBody[583,585]
    handler: CatchClause[588,628]
      param: Identifier[595,600] name="error"
      body: BlockStatement[602,628]
        body: ExpressionStatement[605,626]
          expression: CallExpression[605,625]
            callee: MemberExpression[605,613]
              object: Identifier[605,608] name="log"
              property: Identifier[609,613] name="push"
            arguments: MemberExpression[614,624]
              object: Identifier[614,619] name="error"
              property: Identifier[620,624] name="name"
  body[11]: FunctionDeclaration[672,758]
    id: Identifier[681,690] name="evaluated"
    body: BlockStatement[693,758]
      body[0]: ClassDeclaration[696,709]
        id: Identifier[702,706] name="Read"
        body: ClassBody[707,709]
      body[1]: ExpressionStatement[711,732]
        expression: AssignmentExpression[711,731] operator="="
          left: MemberExpression[711,717]
            object: Identifier[711,715] name="Read"
            property: Identifier[716,717] name="x"
          right: Literal[720,731] value="evaluated" raw="\"evaluated\""
      body[2]: ReturnStatement[734,756]
        argument: CallExpression[741,755]
          callee: Identifier[741,745] name="eval"
          arguments: Literal[746,754] value="Read.x" raw="\"Read.x\""
  body[12]: ExpressionStatement[759,781]
    expression: CallExpression[759,780]
      callee: MemberExpression[759,767]
        object: Identifier[759,762] name="log"
        property: Identifier[763,767] name="push"
      arguments: CallExpression[768,779]
        callee: Identifier[768,777] name="evaluated"
  body[13]: ExpressionStatement[855,972]
    expression: CallExpression[855,971]
      callee: MemberExpression[855,876]
        object: Identifier[855,861] name="Object"
        property: Identifier[862,876] name="defineProperty"
      arguments[0]: MemberExpression[877,895]
        object: Identifier[877,885] name="Function"
        property: Identifier[886,895] name="prototype"
      arguments[1]: Literal[897,908] value="inherited" raw="\"inherited\""
      arguments[2]: ObjectExpression[910,970]
        properties[0]: Property[913,947] method kind="init"
          key: Identifier[913,916] name="set"
          value: FunctionExpression[916,947]
            params: Identifier[917,922] name="value"
            body: BlockStatement[924,947]
              body: ExpressionStatement[928,944]
                expression: CallExpression[928,943]
                  callee: MemberExpression[928,936]
                    object: Identifier[928,931] name="log"
                    property: Identifier[932,936] name="push"
                  arguments: Identifier[937,942] name="value"
        properties[1]: Property[950,968] kind="init"
          key: Identifier[950,962] name="configurable"
          value: Literal[964,968] value=true raw="true"
  body[14]: ClassDeclaration[973,990]
    id: Identifier[979,987] name="Inherits"
    body: ClassBody[988,990]
  body[15]: ExpressionStatement[991,1024]
    expression: AssignmentExpression[991,1023] operator="="
      left: MemberExpression[991,1009]
        object: Identifier[991,999] name="Inherits"
        property: Identifier[1000,1009] name="inherited"
      right: Literal[1012,1023] value="inherited" raw="\"inherited\""
  body[16]: ExpressionStatement[1025,1061]
    expression: UnaryExpression[1025,1060] prefix operator="delete"
      argument: MemberExpression[1032,1060]
        object: MemberExpression[1032,1050]
          object: Identifier[1032,1040] name="Function"
          property: Identifier[1041,1050] name="prototype"
        property: Identifier[1051,1060] name="inherited"
  body[17]: ExpressionStatement[1062,1101]
    expression: CallExpression[1062,1100]
      callee: MemberExpression[1062,1073]
        object: Identifier[1062,1069] name="console"
        property: Identifier[1070,1073] name="log"
      arguments[0]: CallExpression[1074,1084]
        callee: MemberExpression[1074,1082]
          object: Identifier[1074,1077] name="log"
          property: Identifier[1078,1082] name="join"
      arguments[1]: MemberExpression[1086,1099]
        object: Identifier[1086,1092] name="Getter"
        property: Identifier[1093,1099] name="danger"
```

## prints {"mode":"beautify"}: code

```
var log = [];
class Unused {}
Unused.staticProp = log.push("value");
class Read {}
Read.p = 1;
console.log(Read.p);
class Getter {
  static get danger() {
    return "getter";
  }
}
try {
  Getter.danger = "";
} catch (error) {
  log.push(error.name);
}
class Setter {
  static set value(value) {
    log.push(value);
  }
}
Setter.value = "stored";
try {
  Early.p = 1;
  class Early {}
} catch (error) {
  log.push(error.name);
}
function evaluated() {
  class Read {}
  Read.x = "evaluated";
  return eval("Read.x");
}
log.push(evaluated());
Object.defineProperty(
  Function.prototype,
  "inherited",
  {
    set(value) {
      log.push(value);
    },
    configurable: true,
  }
);
class Inherits {}
Inherits.inherited = "inherited";
delete Function.prototype.inherited;
console.log(log.join(), Getter.danger);
```

## prints {"mode":"minify"}: code

```
var log=[];class Unused{}Unused.staticProp=log.push("value");class Read{}Read.p=1;console.log(Read.p);class Getter{static get danger(){return"getter"}}try{Getter.danger=""}catch(error){log.push(error.name)}class Setter{static set value(value){log.push(value)}}Setter.value="stored";try{Early.p=1;class Early{}}catch(error){log.push(error.name)}function evaluated(){class Read{}Read.x="evaluated";return eval("Read.x")}log.push(evaluated());Object.defineProperty(Function.prototype,"inherited",{set(value){log.push(value)},configurable:true});class Inherits{}Inherits.inherited="inherited";delete Function.prototype.inherited;console.log(log.join(),Getter.danger);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
var log=[];class Unused{}Unused.staticProp=log.push("value");class Read{}Read.p=1,console.log(Read.p);class Getter{static get danger(){return"getter"}}try{Getter.danger=""}catch(e){log.push(e.name)}class Setter{static set value(e){log.push(e)}}Setter.value="stored";try{e.p=1;class e{}}catch(e){log.push(e.name)}function evaluated(){class Read{}return Read.x="evaluated",eval("Read.x")}log.push(evaluated()),Object.defineProperty(Function.prototype,"inherited",{set(e){log.push(e)},configurable:!0});class Inherits{}Inherits.inherited="inherited",delete Function.prototype.inherited,console.log(log.join(),Getter.danger);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];class Unused{}Unused.staticProp=log.push("value");class Read{}Read.p=1,console.log(Read.p);class Getter{static get danger(){return"getter"}}try{Getter.danger=""}catch(error){log.push(error.name)}class Setter{static set value(value){log.push(value)}}Setter.value="stored";try{Early.p=1;class Early{}}catch(error){log.push(error.name)}function evaluated(){class Read{}return Read.x="evaluated",eval("Read.x")}log.push(evaluated()),Object.defineProperty(Function.prototype,"inherited",{set(value){log.push(value)},configurable:!0});class Inherits{}Inherits.inherited="inherited",delete Function.prototype.inherited,console.log(log.join(),Getter.danger);
```

## prints {"mode":"copy"}: code

```
// A class read only by one write of its own key goes, the write running
// only its value.
var log = [];
class Unused {}
Unused.staticProp = log.push("value");
// Read elsewhere, defining what the key names, or extending, it stays.
class Read {}
Read.p = 1;
console.log(Read.p);
class Getter {
	static get danger() {
		return "getter";
	}
}
try {
	Getter.danger = "";
} catch (error) {
	log.push(error.name);
}
class Setter {
	static set value(value) {
		log.push(value);
	}
}
Setter.value = "stored";
// Before the class is made, the write throws.
try {
	Early.p = 1;
	class Early {}
} catch (error) {
	log.push(error.name);
}
// An `eval` may read what the store sets.
function evaluated() {
	class Read {}
	Read.x = "evaluated";
	return eval("Read.x");
}
log.push(evaluated());
// A setter `Function.prototype` holds runs for a class lacking the key.
Object.defineProperty(Function.prototype, "inherited", {
	set(value) {
		log.push(value);
	},
	configurable: true
});
class Inherits {}
Inherits.inherited = "inherited";
delete Function.prototype.inherited;
console.log(log.join(), Getter.danger);

```
