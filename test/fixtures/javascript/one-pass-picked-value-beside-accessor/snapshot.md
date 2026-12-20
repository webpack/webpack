## tokenizes: tokens

```
comment[0,85|2,85|0,2]// var[86,89] name[90,93] =[94,95] [[96,97] ][97,98] ;[98,99] var[100,103] name[104,109] =[110,111] null[112,116] ;[116,117] ([118,119] {[119,120] name[122,125] :[125,126] function[127,135] ([136,137] name[137,141] )[141,142] {[143,144] name[147,150] .[150,151] name[151,155] ([155,156] name[156,160] )[160,161] ;[161,162] }[164,165] ,[165,166] name[168,171] name[172,177] ([177,178] )[178,179] {[180,181] return[184,190] name[191,196] ;[196,197] }[199,200] ,[200,201] name[203,206] name[207,212] ([212,213] name[213,217] )[217,218] {[219,220] name[223,228] =[229,230] name[231,235] ;[235,236] }[238,239] }[240,241] )[241,242] .[242,243] name[243,246] ([246,247] string[247,252|248,251]="run" )[252,253] ;[253,254] name[255,258] .[258,259] name[259,263] ([263,264] {[264,265] name[266,267] :[267,268] num[269,270] ,[270,271] name[272,275] name[276,277] ([277,278] )[278,279] {[280,281] throw[282,287] new[288,291] name[292,297] ([297,298] string[298,301|299,300]="b" )[301,302] ;[302,303] }[304,305] }[306,307] .[307,308] name[308,309] )[309,310] ;[310,311] comment[312,386|314,386|312,314]// name[387,390] .[390,391] name[391,395] ([395,396] {[396,397] name[398,399] :[399,400] num[401,402] ,[402,403] name[404,407] name[408,409] ([409,410] name[410,414] )[414,415] {[416,417] }[417,418] }[419,420] .[420,421] name[421,422] )[422,423] ;[423,424] name[425,428] .[428,429] name[429,433] ([433,434] {[434,435] name[436,439] name[440,441] ([441,442] )[442,443] {[444,445] return[446,452] num[453,454] ;[454,455] }[456,457] ,[457,458] name[459,460] :[460,461] num[462,463] }[464,465] .[465,466] name[466,467] )[467,468] ;[468,469] var[470,473] name[474,478] =[479,480] num[481,482] ;[482,483] name[484,487] .[487,488] name[488,492] ([492,493] {[493,494] name[495,496] :[496,497] num[498,499] ,[499,500] name[501,504] [[505,506] ([506,507] name[507,511] ++/--[511,513] ,[513,514] string[515,518|516,517]="b" )[518,519] ][519,520] ([520,521] )[521,522] {[523,524] return[525,531] num[532,533] ;[533,534] }[535,536] }[537,538] .[538,539] name[539,540] ,[540,541] name[542,546] )[546,547] ;[547,548] name[549,556] .[556,557] name[557,560] ([560,561] name[561,564] )[564,565] ;[565,566] end=567
```

## parses: tree

```
Program[0,567] sourceType="module"
  body[0]: VariableDeclaration[86,99] kind="var"
    declarations: VariableDeclarator[90,98]
      id: Identifier[90,93] name="log"
      init: ArrayExpression[96,98]
  body[1]: VariableDeclaration[100,117] kind="var"
    declarations: VariableDeclarator[104,116]
      id: Identifier[104,109] name="value"
      init: Literal[112,116] raw="null"
  body[2]: ExpressionStatement[118,254]
    expression: CallExpression[118,253]
      callee: MemberExpression[118,246]
        object: ObjectExpression[119,241]
          properties[0]: Property[122,165] kind="init"
            key: Identifier[122,125] name="run"
            value: FunctionExpression[127,165]
              params: Identifier[137,141] name="name"
              body: BlockStatement[143,165]
                body: ExpressionStatement[147,162]
                  expression: CallExpression[147,161]
                    callee: MemberExpression[147,155]
                      object: Identifier[147,150] name="log"
                      property: Identifier[151,155] name="push"
                    arguments: Identifier[156,160] name="name"
          properties[1]: Property[168,200] kind="get"
            key: Identifier[172,177] name="value"
            value: FunctionExpression[177,200]
              body: BlockStatement[180,200]
                body: ReturnStatement[184,197]
                  argument: Identifier[191,196] name="value"
          properties[2]: Property[203,239] kind="set"
            key: Identifier[207,212] name="value"
            value: FunctionExpression[212,239]
              params: Identifier[213,217] name="next"
              body: BlockStatement[219,239]
                body: ExpressionStatement[223,236]
                  expression: AssignmentExpression[223,235] operator="="
                    left: Identifier[223,228] name="value"
                    right: Identifier[231,235] name="next"
        property: Identifier[243,246] name="run"
      arguments: Literal[247,252] value="run" raw="\"run\""
  body[3]: ExpressionStatement[255,311]
    expression: CallExpression[255,310]
      callee: MemberExpression[255,263]
        object: Identifier[255,258] name="log"
        property: Identifier[259,263] name="push"
      arguments: MemberExpression[264,309]
        object: ObjectExpression[264,307]
          properties[0]: Property[266,270] kind="init"
            key: Identifier[266,267] name="a"
            value: Literal[269,270] value=1 raw="1"
          properties[1]: Property[272,305] kind="get"
            key: Identifier[276,277] name="b"
            value: FunctionExpression[277,305]
              body: BlockStatement[280,305]
                body: ThrowStatement[282,303]
                  argument: NewExpression[288,302]
                    callee: Identifier[292,297] name="Error"
                    arguments: Literal[298,301] value="b" raw="\"b\""
        property: Identifier[308,309] name="a"
  body[4]: ExpressionStatement[387,424]
    expression: CallExpression[387,423]
      callee: MemberExpression[387,395]
        object: Identifier[387,390] name="log"
        property: Identifier[391,395] name="push"
      arguments: MemberExpression[396,422]
        object: ObjectExpression[396,420]
          properties[0]: Property[398,402] kind="init"
            key: Identifier[398,399] name="a"
            value: Literal[401,402] value=1 raw="1"
          properties[1]: Property[404,418] kind="set"
            key: Identifier[408,409] name="a"
            value: FunctionExpression[409,418]
              params: Identifier[410,414] name="next"
              body: BlockStatement[416,418]
        property: Identifier[421,422] name="a"
  body[5]: ExpressionStatement[425,469]
    expression: CallExpression[425,468]
      callee: MemberExpression[425,433]
        object: Identifier[425,428] name="log"
        property: Identifier[429,433] name="push"
      arguments: MemberExpression[434,467]
        object: ObjectExpression[434,465]
          properties[0]: Property[436,457] kind="get"
            key: Identifier[440,441] name="a"
            value: FunctionExpression[441,457]
              body: BlockStatement[444,457]
                body: ReturnStatement[446,455]
                  argument: Literal[453,454] value=2 raw="2"
          properties[1]: Property[459,463] kind="init"
            key: Identifier[459,460] name="a"
            value: Literal[462,463] value=3 raw="3"
        property: Identifier[466,467] name="a"
  body[6]: VariableDeclaration[470,483] kind="var"
    declarations: VariableDeclarator[474,482]
      id: Identifier[474,478] name="keys"
      init: Literal[481,482] value=0 raw="0"
  body[7]: ExpressionStatement[484,548]
    expression: CallExpression[484,547]
      callee: MemberExpression[484,492]
        object: Identifier[484,487] name="log"
        property: Identifier[488,492] name="push"
      arguments[0]: MemberExpression[493,540]
        object: ObjectExpression[493,538]
          properties[0]: Property[495,499] kind="init"
            key: Identifier[495,496] name="a"
            value: Literal[498,499] value=4 raw="4"
          properties[1]: Property[501,536] computed kind="get"
            key: SequenceExpression[507,518]
              expressions[0]: UpdateExpression[507,513] operator="++"
                argument: Identifier[507,511] name="keys"
              expressions[1]: Literal[515,518] value="b" raw="\"b\""
            value: FunctionExpression[520,536]
              body: BlockStatement[523,536]
                body: ReturnStatement[525,534]
                  argument: Literal[532,533] value=5 raw="5"
        property: Identifier[539,540] name="a"
      arguments[1]: Identifier[542,546] name="keys"
  body[8]: ExpressionStatement[549,566]
    expression: CallExpression[549,565]
      callee: MemberExpression[549,560]
        object: Identifier[549,556] name="console"
        property: Identifier[557,560] name="log"
      arguments: Identifier[561,564] name="log"
```

## prints {"mode":"beautify"}: code

```
var log = [];
var value = null;
(
  {
    run: function (name) {
      log.push(name);
    },
    get value() {
      return value;
    },
    set value(next) {
      value = next;
    }
  }
).run("run");
log.push(
  {
    a: 1,
    get b() {
      throw new Error("b");
    },
  }.a
);
log.push({ a: 1, set a(next) {} }.a);
log.push(
  {
    get a() {
      return 2;
    },
    a: 3,
  }.a
);
var keys = 0;
log.push(
  {
    a: 4,
    get [(keys++, "b")]() {
      return 5;
    },
  }.a,
  keys
);
console.log(log);
```

## prints {"mode":"minify"}: code

```
var log=[];var value=null;({run:function(name){log.push(name)},get value(){return value},set value(next){value=next}}).run("run");log.push({a:1,get b(){throw new Error("b")}}.a);log.push({a:1,set a(next){}}.a);log.push({get a(){return 2},a:3}.a);var keys=0;log.push({a:4,get[(keys++,"b")](){return 5}}.a,keys);console.log(log);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[],value=null;log.push("run"),log.push(1),log.push({a:1,set a(next){}}.a),log.push({get a(){return 2},a:3}.a);var keys=0;log.push({a:4,get[(keys++,"b")](){return 5}}.a,keys),console.log(log);
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":true}: code

```
var log=[],value=null;log.push("run"),log.push(1),log.push({a:1,set a(e){}}.a),log.push({get a(){return 2},a:3}.a);var keys=0;log.push({a:4,get[(keys++,"b")](){return 5}}.a,keys),console.log(log);
```

## prints {"mode":"copy"}: code

```
// A value read off an object literal folds beside a getter or setter of another key.
var log = [];
var value = null;
({
	run: function (name) {
		log.push(name);
	},
	get value() {
		return value;
	},
	set value(next) {
		value = next;
	}
}).run("run");
log.push({ a: 1, get b() { throw new Error("b"); } }.a);
// One of the same key, or of a key computed by a call, keeps the literal.
log.push({ a: 1, set a(next) {} }.a);
log.push({ get a() { return 2; }, a: 3 }.a);
var keys = 0;
log.push({ a: 4, get [(keys++, "b")]() { return 5; } }.a, keys);
console.log(log);

```
