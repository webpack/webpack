## tokenizes: tokens

```
comment[0,81|2,81|0,2]// var[82,85] name[86,88] ;[88,89] var[90,93] name[94,97] =[98,99] [[100,101] ][101,102] ;[102,103] var[104,107] name[108,111] =[112,113] function[114,122] ([123,124] name[124,125] )[125,126] {[127,128] name[129,132] .[132,133] name[133,137] ([137,138] name[138,139] )[139,140] ;[140,141] return[142,148] name[149,150] ;[150,151] }[152,153] ;[153,154] var[155,158] name[159,160] =[161,162] num[163,164] ;[164,165] var[166,169] name[170,174] =[175,176] {[177,178] name[179,181] :[181,182] function[183,191] ([192,193] )[193,194] {[195,196] return[197,203] string[204,210|205,209]="base" +/-[211,212] this[213,217] .[217,218] name[218,219] ;[219,220] }[221,222] }[223,224] ;[224,225] var[226,229] name[230,236] =[237,238] ([239,240] name[240,242] =[243,244] {[245,246] name[247,248] :[248,249] name[250,251] }[252,253] ,[253,254] name[255,257] [[257,258] name[258,261] ([261,262] string[262,265|263,264]="k" )[265,266] ][266,267] =[268,269] name[270,273] ([273,274] string[274,277|275,276]="v" )[277,278] ,[278,279] name[280,286] .[286,287] name[287,301] ([301,302] name[302,304] ,[304,305] name[306,309] ([309,310] string[310,313|311,312]="g" )[313,314] ,[314,315] {[316,317] name[322,325] :[325,326] function[327,335] ([336,337] )[337,338] {[339,340] return[341,347] this[348,352] .[352,353] name[353,354] ;[354,355] }[356,357] ,[357,358] name[363,373] :[373,374] false[375,380] ,[380,381] name[386,398] :[398,399] true[400,404] }[405,406] )[406,407] ,[407,408] name[409,415] .[415,416] name[416,430] ([430,431] name[431,433] ,[433,434] string[435,438|436,437]="g" ,[438,439] {[440,441] name[446,449] :[449,450] function[451,459] ([460,461] name[461,462] )[462,463] {[464,465] this[466,470] .[470,471] name[471,472] =[473,474] name[475,476] ;[476,477] }[478,479] ,[479,480] name[485,495] :[495,496] false[497,502] ,[502,503] name[508,520] :[520,521] true[522,526] }[527,528] )[528,529] ,[529,530] name[531,533] .[533,534] name[534,540] =[541,542] function[543,551] ([552,553] )[553,554] {[555,556] return[557,563] this[564,568] .[568,569] name[569,570] ;[570,571] }[572,573] ,[573,574] name[575,577] [[577,578] string[578,591|579,590]="quoted-name" ][591,592] =[593,594] num[595,596] ,[596,597] name[598,600] .[600,601] name[601,606] =[607,608] num[609,610] ,[610,611] name[612,614] .[614,615] name[615,616] =[617,618] num[619,620] ,[620,621] name[622,624] )[624,625] ;[625,626] var[627,630] name[631,636] =[637,638] {[639,640] name[641,650] :[650,651] name[652,656] ,[656,657] name[658,659] :[659,660] num[661,662] ,[662,663] name[664,666] :[666,667] function[668,676] ([677,678] )[678,679] {[680,681] return[682,688] string[689,694|690,693]="own" +/-[695,696] this[697,701] .[701,702] name[702,703] ;[703,704] }[705,706] }[707,708] ;[708,709] name[710,716] .[716,717] name[717,718] =[719,720] num[721,722] ;[722,723] name[724,731] .[731,732] name[732,735] ([735,736] name[736,740] .[740,741] name[741,750] ([750,751] name[751,757] )[757,758] ,[758,759] name[760,766] .[766,767] name[767,773] ([773,774] )[774,775] ,[775,776] name[777,782] .[782,783] name[783,785] ([785,786] )[786,787] ,[787,788] name[789,795] .[795,796] name[796,800] ([800,801] name[801,806] )[806,807] .[807,808] name[808,812] ([812,813] )[813,814] ,[814,815] name[816,819] .[819,820] name[820,824] ([824,825] )[825,826] )[826,827] ;[827,828] end=829
```

## parses: tree

```
Program[0,829] sourceType="module"
  body[0]: VariableDeclaration[82,89] kind="var"
    declarations: VariableDeclarator[86,88]
      id: Identifier[86,88] name="_a"
  body[1]: VariableDeclaration[90,103] kind="var"
    declarations: VariableDeclarator[94,102]
      id: Identifier[94,97] name="log"
      init: ArrayExpression[100,102]
  body[2]: VariableDeclaration[104,154] kind="var"
    declarations: VariableDeclarator[108,153]
      id: Identifier[108,111] name="key"
      init: FunctionExpression[114,153]
        params: Identifier[124,125] name="x"
        body: BlockStatement[127,153]
          body[0]: ExpressionStatement[129,141]
            expression: CallExpression[129,140]
              callee: MemberExpression[129,137]
                object: Identifier[129,132] name="log"
                property: Identifier[133,137] name="push"
              arguments: Identifier[138,139] name="x"
          body[1]: ReturnStatement[142,151]
            argument: Identifier[149,150] name="x"
  body[3]: VariableDeclaration[155,165] kind="var"
    declarations: VariableDeclarator[159,164]
      id: Identifier[159,160] name="a"
      init: Literal[163,164] value=1 raw="1"
  body[4]: VariableDeclaration[166,225] kind="var"
    declarations: VariableDeclarator[170,224]
      id: Identifier[170,174] name="base"
      init: ObjectExpression[177,224]
        properties: Property[179,222] kind="init"
          key: Identifier[179,181] name="hi"
          value: FunctionExpression[183,222]
            body: BlockStatement[195,222]
              body: ReturnStatement[197,220]
                argument: BinaryExpression[204,219] operator="+"
                  left: Literal[204,210] value="base" raw="\"base\""
                  right: MemberExpression[213,219]
                    object: ThisExpression[213,217]
                    property: Identifier[218,219] name="v"
  body[5]: VariableDeclaration[226,626] kind="var"
    declarations: VariableDeclarator[230,625]
      id: Identifier[230,236] name="object"
      init: SequenceExpression[240,624]
        expressions[0]: AssignmentExpression[240,253] operator="="
          left: Identifier[240,242] name="_a"
          right: ObjectExpression[245,253]
            properties: Property[247,251] kind="init"
              key: Identifier[247,248] name="a"
              value: Identifier[250,251] name="a"
        expressions[1]: AssignmentExpression[255,278] operator="="
          left: MemberExpression[255,267] computed
            object: Identifier[255,257] name="_a"
            property: CallExpression[258,266]
              callee: Identifier[258,261] name="key"
              arguments: Literal[262,265] value="k" raw="\"k\""
          right: CallExpression[270,278]
            callee: Identifier[270,273] name="key"
            arguments: Literal[274,277] value="v" raw="\"v\""
        expressions[2]: CallExpression[280,407]
          callee: MemberExpression[280,301]
            object: Identifier[280,286] name="Object"
            property: Identifier[287,301] name="defineProperty"
          arguments[0]: Identifier[302,304] name="_a"
          arguments[1]: CallExpression[306,314]
            callee: Identifier[306,309] name="key"
            arguments: Literal[310,313] value="g" raw="\"g\""
          arguments[2]: ObjectExpression[316,406]
            properties[0]: Property[322,357] kind="init"
              key: Identifier[322,325] name="get"
              value: FunctionExpression[327,357]
                body: BlockStatement[339,357]
                  body: ReturnStatement[341,355]
                    argument: MemberExpression[348,354]
                      object: ThisExpression[348,352]
                      property: Identifier[353,354] name="a"
            properties[1]: Property[363,380] kind="init"
              key: Identifier[363,373] name="enumerable"
              value: Literal[375,380] value=false raw="false"
            properties[2]: Property[386,404] kind="init"
              key: Identifier[386,398] name="configurable"
              value: Literal[400,404] value=true raw="true"
        expressions[3]: CallExpression[409,529]
          callee: MemberExpression[409,430]
            object: Identifier[409,415] name="Object"
            property: Identifier[416,430] name="defineProperty"
          arguments[0]: Identifier[431,433] name="_a"
          arguments[1]: Literal[435,438] value="g" raw="\"g\""
          arguments[2]: ObjectExpression[440,528]
            properties[0]: Property[446,479] kind="init"
              key: Identifier[446,449] name="set"
              value: FunctionExpression[451,479]
                params: Identifier[461,462] name="v"
                body: BlockStatement[464,479]
                  body: ExpressionStatement[466,477]
                    expression: AssignmentExpression[466,476] operator="="
                      left: MemberExpression[466,472]
                        object: ThisExpression[466,470]
                        property: Identifier[471,472] name="a"
                      right: Identifier[475,476] name="v"
            properties[1]: Property[485,502] kind="init"
              key: Identifier[485,495] name="enumerable"
              value: Literal[497,502] value=false raw="false"
            properties[2]: Property[508,526] kind="init"
              key: Identifier[508,520] name="configurable"
              value: Literal[522,526] value=true raw="true"
        expressions[4]: AssignmentExpression[531,573] operator="="
          left: MemberExpression[531,540]
            object: Identifier[531,533] name="_a"
            property: Identifier[534,540] name="method"
          right: FunctionExpression[543,573]
            body: BlockStatement[555,573]
              body: ReturnStatement[557,571]
                argument: MemberExpression[564,570]
                  object: ThisExpression[564,568]
                  property: Identifier[569,570] name="a"
        expressions[5]: AssignmentExpression[575,596] operator="="
          left: MemberExpression[575,592] computed
            object: Identifier[575,577] name="_a"
            property: Literal[578,591] value="quoted-name" raw="\"quoted-name\""
          right: Literal[595,596] value=2 raw="2"
        expressions[6]: AssignmentExpression[598,610] operator="="
          left: MemberExpression[598,606]
            object: Identifier[598,600] name="_a"
            property: Identifier[601,606] name="async"
          right: Literal[609,610] value=3 raw="3"
        expressions[7]: AssignmentExpression[612,620] operator="="
          left: MemberExpression[612,616]
            object: Identifier[612,614] name="_a"
            property: Identifier[615,616] name="v"
          right: Literal[619,620] value=7 raw="7"
        expressions[8]: Identifier[622,624] name="_a"
  body[6]: VariableDeclaration[627,709] kind="var"
    declarations: VariableDeclarator[631,708]
      id: Identifier[631,636] name="child"
      init: ObjectExpression[639,708]
        properties[0]: Property[641,656] kind="init"
          key: Identifier[641,650] name="__proto__"
          value: Identifier[652,656] name="base"
        properties[1]: Property[658,662] kind="init"
          key: Identifier[658,659] name="v"
          value: Literal[661,662] value=1 raw="1"
        properties[2]: Property[664,706] kind="init"
          key: Identifier[664,666] name="hi"
          value: FunctionExpression[668,706]
            body: BlockStatement[680,706]
              body: ReturnStatement[682,704]
                argument: BinaryExpression[689,703] operator="+"
                  left: Literal[689,694] value="own" raw="\"own\""
                  right: MemberExpression[697,703]
                    object: ThisExpression[697,701]
                    property: Identifier[702,703] name="v"
  body[7]: ExpressionStatement[710,723]
    expression: AssignmentExpression[710,722] operator="="
      left: MemberExpression[710,718]
        object: Identifier[710,716] name="object"
        property: Identifier[717,718] name="g"
      right: Literal[721,722] value=5 raw="5"
  body[8]: ExpressionStatement[724,828]
    expression: CallExpression[724,827]
      callee: MemberExpression[724,735]
        object: Identifier[724,731] name="console"
        property: Identifier[732,735] name="log"
      arguments[0]: CallExpression[736,758]
        callee: MemberExpression[736,750]
          object: Identifier[736,740] name="JSON"
          property: Identifier[741,750] name="stringify"
        arguments: Identifier[751,757] name="object"
      arguments[1]: CallExpression[760,775]
        callee: MemberExpression[760,773]
          object: Identifier[760,766] name="object"
          property: Identifier[767,773] name="method"
      arguments[2]: CallExpression[777,787]
        callee: MemberExpression[777,785]
          object: Identifier[777,782] name="child"
          property: Identifier[783,785] name="hi"
      arguments[3]: CallExpression[789,814]
        callee: MemberExpression[789,812]
          object: CallExpression[789,807]
            callee: MemberExpression[789,800]
              object: Identifier[789,795] name="Object"
              property: Identifier[796,800] name="keys"
            arguments: Identifier[801,806] name="child"
          property: Identifier[808,812] name="join"
      arguments[4]: CallExpression[816,826]
        callee: MemberExpression[816,824]
          object: Identifier[816,819] name="log"
          property: Identifier[820,824] name="join"
```

## prints {"mode":"beautify"}: code

```
var _a;
var log = [];
var key = function (x) {
  log.push(x);
  return x;
};
var a = 1;
var base = {
  hi: function () {
    return "base" + this.v;
  },
};
var object =
  (
    _a = { a: a },
    _a[key("k")] = key("v"),
    Object.defineProperty(
      _a,
      key("g"),
      {
        get: function () {
          return this.a;
        },
        enumerable: false,
        configurable: true,
      }
    ),
    Object.defineProperty(
      _a,
      "g",
      {
        set: function (v) {
          this.a = v;
        },
        enumerable: false,
        configurable: true,
      }
    ),
    _a.method = function () {
      return this.a;
    },
    _a["quoted-name"] = 2,
    _a.async = 3,
    _a.v = 7,
    _a
  );
var child = {
  __proto__: base,
  v: 1,
  hi: function () {
    return "own" + this.v;
  },
};
object.g = 5;
console.log(
  JSON.stringify(object),
  object.method(),
  child.hi(),
  Object.keys(child).join(),
  log.join()
);
```

## prints {"mode":"minify"}: code

```
var _a;var log=[];var key=function(x){log.push(x);return x};var a=1;var base={hi:function(){return"base"+this.v}};var object=(_a={a:a},_a[key("k")]=key("v"),Object.defineProperty(_a,key("g"),{get:function(){return this.a},enumerable:false,configurable:true}),Object.defineProperty(_a,"g",{set:function(v){this.a=v},enumerable:false,configurable:true}),_a.method=function(){return this.a},_a["quoted-name"]=2,_a.async=3,_a.v=7,_a);var child={__proto__:base,v:1,hi:function(){return"own"+this.v}};object.g=5;console.log(JSON.stringify(object),object.method(),child.hi(),Object.keys(child).join(),log.join());
```

## prints {"mode":"minify","module":false,"ecma":2020,"compress":{"ecma":2020}}: code

```
var _a,log=[],key=function(e){return log.push(e),e},a=1,base={hi:function(){return"base"+this.v}},object=(_a={a},_a[key("k")]=key("v"),Object.defineProperty(_a,key("g"),{get:function(){return this.a},enumerable:!1,configurable:!0}),Object.defineProperty(_a,"g",{set:function(e){this.a=e},enumerable:!1,configurable:!0}),_a.method=function(){return this.a},_a["quoted-name"]=2,_a.async=3,_a.v=7,_a),child={__proto__:base,v:1,hi:function(){return"own"+this.v}};object.g=5,console.log(JSON.stringify(object),object.method(),child.hi(),Object.keys(child).join(),log.join());
```

## prints {"mode":"minify","module":false,"ecma":2020,"toplevel":true,"compress":{"ecma":2020,"passes":2}}: code

```
var e,n=[],t=function(e){return n.push(e),e},a=1,r=(e={a},e[t("k")]=t("v"),Object.defineProperty(e,t("g"),{get:function(){return this.a},enumerable:!1,configurable:!0}),Object.defineProperty(e,"g",{set:function(e){this.a=e},enumerable:!1,configurable:!0}),e.method=function(){return this.a},e["quoted-name"]=2,e.async=3,e.v=7,e),i={__proto__:{hi:function(){return"base"+this.v}},v:1,hi:function(){return"own"+this.v}};r.g=5,console.log(JSON.stringify(r),r.method(),i.hi(),Object.keys(i).join(),n.join());
```

## prints {"mode":"minify","module":false,"ecma":5,"mangle":false,"compress":{"ecma":5,"pure_getters":false,"pure_conversions":false}}: code

```
var _a,log=[],key=function(x){return log.push(x),x},a=1,base={hi:function(){return"base"+this.v}},object=(_a={a:a},_a[key("k")]=key("v"),Object.defineProperty(_a,key("g"),{get:function(){return this.a},enumerable:!1,configurable:!0}),Object.defineProperty(_a,"g",{set:function(v){this.a=v},enumerable:!1,configurable:!0}),_a.method=function(){return this.a},_a["quoted-name"]=2,_a.async=3,_a.v=7,_a),child={__proto__:base,v:1,hi:function(){return"own"+this.v}};object.g=5,console.log(JSON.stringify(object),object.method(),child.hi(),Object.keys(child).join(),log.join());
```

## prints {"mode":"copy"}: code

```
// _shared/downlevel/object-literals.js compiled by TypeScript 5.9.3, target es5.
var _a;
var log = [];
var key = function (x) { log.push(x); return x; };
var a = 1;
var base = { hi: function () { return "base" + this.v; } };
var object = (_a = { a: a }, _a[key("k")] = key("v"), Object.defineProperty(_a, key("g"), {
    get: function () { return this.a; },
    enumerable: false,
    configurable: true
}), Object.defineProperty(_a, "g", {
    set: function (v) { this.a = v; },
    enumerable: false,
    configurable: true
}), _a.method = function () { return this.a; }, _a["quoted-name"] = 2, _a.async = 3, _a.v = 7, _a);
var child = { __proto__: base, v: 1, hi: function () { return "own" + this.v; } };
object.g = 5;
console.log(JSON.stringify(object), object.method(), child.hi(), Object.keys(child).join(), log.join());

```
