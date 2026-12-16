## tokenizes: tokens

```
class[0,5] name[6,10] {[11,12] }[12,13] class[14,19] name[20,25] extends[26,33] name[34,38] {[39,40] name[42,53] ([53,54] name[54,61] )[61,62] {[63,64] name[67,77] .[77,78] name[78,93] ([93,94] ([94,95] )[95,96] =>[97,99] {[100,101] super[105,110] ([110,111] )[111,112] ;[112,113] name[117,121] ([121,122] name[122,129] )[129,130] ?[131,132] this[133,137] .[137,138] name[138,141] =[142,143] num[144,145] :[146,147] this[148,152] .[152,153] name[153,156] =[157,158] num[159,160] ;[160,161] }[164,165] )[165,166] ;[166,167] }[169,170] }[171,172] name[173,183] .[183,184] name[184,199] =[200,201] function[202,210] ([211,212] name[212,220] )[220,221] {[222,223] name[225,233] ([233,234] )[234,235] ;[235,236] }[237,238] ;[238,239] function[240,248] name[249,253] ([253,254] name[254,261] )[261,262] {[263,264] name[266,273] .[273,274] name[274,277] ([277,278] string[278,284|279,283]="test" )[284,285] ;[285,286] return[288,294] name[295,302] ;[302,303] }[304,305] name[306,313] .[313,314] name[314,317] ([317,318] new[318,321] name[322,327] ([327,328] true[328,332] )[332,333] .[333,334] name[334,337] ,[337,338] new[339,342] name[343,348] ([348,349] false[349,354] )[354,355] .[355,356] name[356,359] )[359,360] ;[360,361] try[362,365] {[366,367] new[369,372] class[373,378] extends[379,386] name[387,391] {[392,393] name[396,407] ([407,408] )[408,409] {[410,411] name[415,419] ([419,420] true[420,424] )[424,425] ?[426,427] this[428,432] .[432,433] name[433,436] =[437,438] num[439,440] :[441,442] this[443,447] .[447,448] name[448,451] =[452,453] num[454,455] ;[455,456] super[460,465] ([465,466] )[466,467] ;[467,468] }[471,472] }[474,475] ([475,476] )[476,477] ;[477,478] }[479,480] catch[481,486] ([487,488] name[488,493] )[493,494] {[495,496] name[498,505] .[505,506] name[506,509] ([509,510] name[510,515] .[515,516] name[516,520] )[520,521] ;[521,522] }[523,524] end=525
```

## parses: tree

```
Program[0,525] sourceType="module"
  body[0]: ClassDeclaration[0,13]
    id: Identifier[6,10] name="Base"
    body: ClassBody[11,13]
  body[1]: ClassDeclaration[14,172]
    id: Identifier[20,25] name="Child"
    superClass: Identifier[34,38] name="Base"
    body: ClassBody[39,172]
      body: MethodDefinition[42,170] kind="constructor"
        key: Identifier[42,53] name="constructor"
        value: FunctionExpression[53,170]
          params: Identifier[54,61] name="enabled"
          body: BlockStatement[63,170]
            body: ExpressionStatement[67,167]
              expression: CallExpression[67,166]
                callee: MemberExpression[67,93]
                  object: Identifier[67,77] name="globalThis"
                  property: Identifier[78,93] name="runWithReceiver"
                arguments: ArrowFunctionExpression[94,165]
                  body: BlockStatement[100,165]
                    body[0]: ExpressionStatement[105,113]
                      expression: CallExpression[105,112]
                        callee: Super[105,110]
                    body[1]: ExpressionStatement[117,161]
                      expression: ConditionalExpression[117,160]
                        test: CallExpression[117,130]
                          callee: Identifier[117,121] name="test"
                          arguments: Identifier[122,129] name="enabled"
                        consequent: AssignmentExpression[133,145] operator="="
                          left: MemberExpression[133,141]
                            object: ThisExpression[133,137]
                            property: Identifier[138,141] name="key"
                          right: Literal[144,145] value=1 raw="1"
                        alternate: AssignmentExpression[148,160] operator="="
                          left: MemberExpression[148,156]
                            object: ThisExpression[148,152]
                            property: Identifier[153,156] name="key"
                          right: Literal[159,160] value=2 raw="2"
  body[2]: ExpressionStatement[173,239]
    expression: AssignmentExpression[173,238] operator="="
      left: MemberExpression[173,199]
        object: Identifier[173,183] name="globalThis"
        property: Identifier[184,199] name="runWithReceiver"
      right: FunctionExpression[202,238]
        params: Identifier[212,220] name="callback"
        body: BlockStatement[222,238]
          body: ExpressionStatement[225,236]
            expression: CallExpression[225,235]
              callee: Identifier[225,233] name="callback"
  body[3]: FunctionDeclaration[240,305]
    id: Identifier[249,253] name="test"
    params: Identifier[254,261] name="enabled"
    body: BlockStatement[263,305]
      body[0]: ExpressionStatement[266,286]
        expression: CallExpression[266,285]
          callee: MemberExpression[266,277]
            object: Identifier[266,273] name="console"
            property: Identifier[274,277] name="log"
          arguments: Literal[278,284] value="test" raw="\"test\""
      body[1]: ReturnStatement[288,303]
        argument: Identifier[295,302] name="enabled"
  body[4]: ExpressionStatement[306,361]
    expression: CallExpression[306,360]
      callee: MemberExpression[306,317]
        object: Identifier[306,313] name="console"
        property: Identifier[314,317] name="log"
      arguments[0]: MemberExpression[318,337]
        object: NewExpression[318,333]
          callee: Identifier[322,327] name="Child"
          arguments: Literal[328,332] value=true raw="true"
        property: Identifier[334,337] name="key"
      arguments[1]: MemberExpression[339,359]
        object: NewExpression[339,355]
          callee: Identifier[343,348] name="Child"
          arguments: Literal[349,354] value=false raw="false"
        property: Identifier[356,359] name="key"
  body[5]: TryStatement[362,524]
    block: BlockStatement[366,480]
      body: ExpressionStatement[369,478]
        expression: NewExpression[369,477]
          callee: ClassExpression[373,475]
            superClass: Identifier[387,391] name="Base"
            body: ClassBody[392,475]
              body: MethodDefinition[396,472] kind="constructor"
                key: Identifier[396,407] name="constructor"
                value: FunctionExpression[407,472]
                  body: BlockStatement[410,472]
                    body[0]: ExpressionStatement[415,456]
                      expression: ConditionalExpression[415,455]
                        test: CallExpression[415,425]
                          callee: Identifier[415,419] name="test"
                          arguments: Literal[420,424] value=true raw="true"
                        consequent: AssignmentExpression[428,440] operator="="
                          left: MemberExpression[428,436]
                            object: ThisExpression[428,432]
                            property: Identifier[433,436] name="key"
                          right: Literal[439,440] value=1 raw="1"
                        alternate: AssignmentExpression[443,455] operator="="
                          left: MemberExpression[443,451]
                            object: ThisExpression[443,447]
                            property: Identifier[448,451] name="key"
                          right: Literal[454,455] value=2 raw="2"
                    body[1]: ExpressionStatement[460,468]
                      expression: CallExpression[460,467]
                        callee: Super[460,465]
    handler: CatchClause[481,524]
      param: Identifier[488,493] name="error"
      body: BlockStatement[495,524]
        body: ExpressionStatement[498,522]
          expression: CallExpression[498,521]
            callee: MemberExpression[498,509]
              object: Identifier[498,505] name="console"
              property: Identifier[506,509] name="log"
            arguments: MemberExpression[510,520]
              object: Identifier[510,515] name="error"
              property: Identifier[516,520] name="name"
```

## prints {"mode":"beautify"}: code

```
class Base {}
class Child extends Base {
  constructor(enabled) {
    globalThis.runWithReceiver(
      () => {
        super();
        test(enabled) ? this.key = 1 : this.key = 2;
      }
    );
  }
}
globalThis.runWithReceiver =
  function(callback) {
    callback();
  };
function test(enabled) {
  console.log("test");
  return enabled;
}
console.log(new Child(true).key, new Child(false).key);
try {
  new class extends Base {
    constructor() {
      test(true) ? this.key = 1 : this.key = 2;
      super();
    }
  };
} catch (error) {
  console.log(error.name);
}
```

## prints {"mode":"minify"}: code

```
class Base{}class Child extends Base{constructor(enabled){globalThis.runWithReceiver(()=>{super();test(enabled)?this.key=1:this.key=2})}}globalThis.runWithReceiver=function(callback){callback()};function test(enabled){console.log("test");return enabled}console.log(new Child(true).key,new Child(false).key);try{new class extends Base{constructor(){test(true)?this.key=1:this.key=2;super()}}}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
class Base{}class Child extends Base{constructor(enabled){globalThis.runWithReceiver(()=>{super(),this.key=test(enabled)?1:2})}}globalThis.runWithReceiver=function(callback){callback()};function test(enabled){return console.log("test"),enabled}console.log(new Child(!0).key,new Child(!1).key);try{new class extends Base{constructor(){test(!0)?this.key=1:this.key=2,super()}}}catch(error){console.log(error.name)}
```

## prints {"mode":"copy"}: code

```
class Base {}
class Child extends Base {
	constructor(enabled) {
		globalThis.runWithReceiver(() => {
			super();
			test(enabled) ? this.key = 1 : this.key = 2;
		});
	}
}
globalThis.runWithReceiver = function (callback) {
	callback();
};
function test(enabled) {
	console.log("test");
	return enabled;
}
console.log(new Child(true).key, new Child(false).key);
try {
	new class extends Base {
		constructor() {
			test(true) ? this.key = 1 : this.key = 2;
			super();
		}
	}();
} catch (error) {
	console.log(error.name);
}

```
