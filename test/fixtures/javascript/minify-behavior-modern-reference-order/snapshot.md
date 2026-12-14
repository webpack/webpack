## tokenizes: tokens

```
name[0,3] name[4,10] =[11,12] [[13,14] ][14,15] ;[15,16] name[17,20] name[21,27] ;[27,28] const[29,34] name[35,41] =[42,43] {[44,45] name[47,50] name[51,56] ([56,57] )[57,58] {[59,60] name[61,67] .[67,68] name[68,72] ([72,73] string[73,78|74,77]="get" )[78,79] ;[79,80] return[81,87] name[88,94] ;[94,95] }[96,97] ,[97,98] name[100,103] name[104,109] ([109,110] name[110,115] )[115,116] {[117,118] name[119,125] .[125,126] name[126,130] ([130,131] string[131,137|132,136]="set:" +/-[138,139] name[140,145] )[145,146] ;[146,147] name[148,154] =[155,156] name[157,162] ;[162,163] }[164,165] }[166,167] ;[167,168] const[169,174] name[175,178] =[179,180] {[181,182] [[183,184] name[184,190] .[190,191] name[191,202] ][202,203] ([203,204] name[204,208] )[208,209] {[210,211] name[212,218] .[218,219] name[219,223] ([223,224] string[224,230|225,229]="key:" +/-[231,232] name[233,237] )[237,238] ;[238,239] return[240,246] string[247,254|248,253]="value" ;[254,255] }[256,257] }[258,259] ;[259,260] function[261,269] name[270,274] ([274,275] )[275,276] {[277,278] name[279,285] .[285,286] name[286,290] ([290,291] string[291,297|292,296]="base" )[297,298] ;[298,299] return[300,306] name[307,313] ;[313,314] }[315,316] function[317,325] name[326,331] ([331,332] )[332,333] {[334,335] name[336,342] .[342,343] name[343,347] ([347,348] string[348,355|349,354]="right" )[355,356] ;[356,357] return[358,364] num[365,366] ;[366,367] }[368,369] for[370,373] ([374,375] const[375,380] name[381,386] name[387,389] [[390,391] name[391,400] ,[400,401] null[402,406] ,[406,407] false[408,413] ,[413,414] num[415,416] ,[416,417] num[418,419] ][419,420] )[420,421] {[422,423] name[425,431] =[432,433] name[434,439] ;[439,440] name[441,447] =[448,449] [[450,451] ][451,452] ;[452,453] name[455,459] ([459,460] )[460,461] [[461,462] name[462,465] ][465,466] _=[467,470] name[471,476] ([476,477] )[477,478] ;[478,479] name[481,488] .[488,489] name[489,492] ([492,493] string[493,502|494,501]="nullish" ,[502,503] name[504,510] ([510,511] name[511,516] )[516,517] ,[517,518] name[519,525] ,[525,526] name[527,533] .[533,534] name[534,538] ([538,539] string[539,542|540,541]="|" )[542,543] )[543,544] ;[544,545] name[547,553] =[554,555] name[556,561] ;[561,562] name[563,569] =[570,571] [[572,573] ][573,574] ;[574,575] name[577,581] ([581,582] )[582,583] [[583,584] name[584,587] ][587,588] _=[589,592] name[593,598] ([598,599] )[599,600] ;[600,601] name[603,610] .[610,611] name[611,614] ([614,615] string[615,619|616,618]="or" ,[619,620] name[621,627] ([627,628] name[628,633] )[633,634] ,[634,635] name[636,642] ,[642,643] name[644,650] .[650,651] name[651,655] ([655,656] string[656,659|657,658]="|" )[659,660] )[660,661] ;[661,662] name[664,670] =[671,672] name[673,678] ;[678,679] name[680,686] =[687,688] [[689,690] ][690,691] ;[691,692] name[694,698] ([698,699] )[699,700] [[700,701] name[701,704] ][704,705] _=[706,709] name[710,715] ([715,716] )[716,717] ;[717,718] name[720,727] .[727,728] name[728,731] ([731,732] string[732,737|733,736]="and" ,[737,738] name[739,745] ([745,746] name[746,751] )[751,752] ,[752,753] name[754,760] ,[760,761] name[762,768] .[768,769] name[769,773] ([773,774] string[774,777|775,776]="|" )[777,778] )[778,779] ;[779,780] }[781,782] end=783
```

## parses: tree

```
Program[0,783] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="let"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,10] name="events"
      init: ArrayExpression[13,15]
  body[1]: VariableDeclaration[17,28] kind="let"
    declarations: VariableDeclarator[21,27]
      id: Identifier[21,27] name="stored"
  body[2]: VariableDeclaration[29,168] kind="const"
    declarations: VariableDeclarator[35,167]
      id: Identifier[35,41] name="object"
      init: ObjectExpression[44,167]
        properties[0]: Property[47,97] kind="get"
          key: Identifier[51,56] name="value"
          value: FunctionExpression[56,97]
            body: BlockStatement[59,97]
              body[0]: ExpressionStatement[61,80]
                expression: CallExpression[61,79]
                  callee: MemberExpression[61,72]
                    object: Identifier[61,67] name="events"
                    property: Identifier[68,72] name="push"
                  arguments: Literal[73,78] value="get" raw="\"get\""
              body[1]: ReturnStatement[81,95]
                argument: Identifier[88,94] name="stored"
        properties[1]: Property[100,165] kind="set"
          key: Identifier[104,109] name="value"
          value: FunctionExpression[109,165]
            params: Identifier[110,115] name="value"
            body: BlockStatement[117,165]
              body[0]: ExpressionStatement[119,147]
                expression: CallExpression[119,146]
                  callee: MemberExpression[119,130]
                    object: Identifier[119,125] name="events"
                    property: Identifier[126,130] name="push"
                  arguments: BinaryExpression[131,145] operator="+"
                    left: Literal[131,137] value="set:" raw="\"set:\""
                    right: Identifier[140,145] name="value"
              body[1]: ExpressionStatement[148,163]
                expression: AssignmentExpression[148,162] operator="="
                  left: Identifier[148,154] name="stored"
                  right: Identifier[157,162] name="value"
  body[3]: VariableDeclaration[169,260] kind="const"
    declarations: VariableDeclarator[175,259]
      id: Identifier[175,178] name="key"
      init: ObjectExpression[181,259]
        properties: Property[183,257] computed method kind="init"
          key: MemberExpression[184,202]
            object: Identifier[184,190] name="Symbol"
            property: Identifier[191,202] name="toPrimitive"
          value: FunctionExpression[203,257]
            params: Identifier[204,208] name="hint"
            body: BlockStatement[210,257]
              body[0]: ExpressionStatement[212,239]
                expression: CallExpression[212,238]
                  callee: MemberExpression[212,223]
                    object: Identifier[212,218] name="events"
                    property: Identifier[219,223] name="push"
                  arguments: BinaryExpression[224,237] operator="+"
                    left: Literal[224,230] value="key:" raw="\"key:\""
                    right: Identifier[233,237] name="hint"
              body[1]: ReturnStatement[240,255]
                argument: Literal[247,254] value="value" raw="\"value\""
  body[4]: FunctionDeclaration[261,316]
    id: Identifier[270,274] name="base"
    body: BlockStatement[277,316]
      body[0]: ExpressionStatement[279,299]
        expression: CallExpression[279,298]
          callee: MemberExpression[279,290]
            object: Identifier[279,285] name="events"
            property: Identifier[286,290] name="push"
          arguments: Literal[291,297] value="base" raw="\"base\""
      body[1]: ReturnStatement[300,314]
        argument: Identifier[307,313] name="object"
  body[5]: FunctionDeclaration[317,369]
    id: Identifier[326,331] name="right"
    body: BlockStatement[334,369]
      body[0]: ExpressionStatement[336,357]
        expression: CallExpression[336,356]
          callee: MemberExpression[336,347]
            object: Identifier[336,342] name="events"
            property: Identifier[343,347] name="push"
          arguments: Literal[348,355] value="right" raw="\"right\""
      body[1]: ReturnStatement[358,367]
        argument: Literal[365,366] value=7 raw="7"
  body[6]: ForOfStatement[370,782]
    left: VariableDeclaration[375,386] kind="const"
      declarations: VariableDeclarator[381,386]
        id: Identifier[381,386] name="value"
    right: ArrayExpression[390,420]
      elements[0]: Identifier[391,400] name="undefined"
      elements[1]: Literal[402,406] raw="null"
      elements[2]: Literal[408,413] value=false raw="false"
      elements[3]: Literal[415,416] value=0 raw="0"
      elements[4]: Literal[418,419] value=1 raw="1"
    body: BlockStatement[422,782]
      body[0]: ExpressionStatement[425,440]
        expression: AssignmentExpression[425,439] operator="="
          left: Identifier[425,431] name="stored"
          right: Identifier[434,439] name="value"
      body[1]: ExpressionStatement[441,453]
        expression: AssignmentExpression[441,452] operator="="
          left: Identifier[441,447] name="events"
          right: ArrayExpression[450,452]
      body[2]: ExpressionStatement[455,479]
        expression: AssignmentExpression[455,478] operator="??="
          left: MemberExpression[455,466] computed
            object: CallExpression[455,461]
              callee: Identifier[455,459] name="base"
            property: Identifier[462,465] name="key"
          right: CallExpression[471,478]
            callee: Identifier[471,476] name="right"
      body[3]: ExpressionStatement[481,545]
        expression: CallExpression[481,544]
          callee: MemberExpression[481,492]
            object: Identifier[481,488] name="console"
            property: Identifier[489,492] name="log"
          arguments[0]: Literal[493,502] value="nullish" raw="\"nullish\""
          arguments[1]: CallExpression[504,517]
            callee: Identifier[504,510] name="String"
            arguments: Identifier[511,516] name="value"
          arguments[2]: Identifier[519,525] name="stored"
          arguments[3]: CallExpression[527,543]
            callee: MemberExpression[527,538]
              object: Identifier[527,533] name="events"
              property: Identifier[534,538] name="join"
            arguments: Literal[539,542] value="|" raw="\"|\""
      body[4]: ExpressionStatement[547,562]
        expression: AssignmentExpression[547,561] operator="="
          left: Identifier[547,553] name="stored"
          right: Identifier[556,561] name="value"
      body[5]: ExpressionStatement[563,575]
        expression: AssignmentExpression[563,574] operator="="
          left: Identifier[563,569] name="events"
          right: ArrayExpression[572,574]
      body[6]: ExpressionStatement[577,601]
        expression: AssignmentExpression[577,600] operator="||="
          left: MemberExpression[577,588] computed
            object: CallExpression[577,583]
              callee: Identifier[577,581] name="base"
            property: Identifier[584,587] name="key"
          right: CallExpression[593,600]
            callee: Identifier[593,598] name="right"
      body[7]: ExpressionStatement[603,662]
        expression: CallExpression[603,661]
          callee: MemberExpression[603,614]
            object: Identifier[603,610] name="console"
            property: Identifier[611,614] name="log"
          arguments[0]: Literal[615,619] value="or" raw="\"or\""
          arguments[1]: CallExpression[621,634]
            callee: Identifier[621,627] name="String"
            arguments: Identifier[628,633] name="value"
          arguments[2]: Identifier[636,642] name="stored"
          arguments[3]: CallExpression[644,660]
            callee: MemberExpression[644,655]
              object: Identifier[644,650] name="events"
              property: Identifier[651,655] name="join"
            arguments: Literal[656,659] value="|" raw="\"|\""
      body[8]: ExpressionStatement[664,679]
        expression: AssignmentExpression[664,678] operator="="
          left: Identifier[664,670] name="stored"
          right: Identifier[673,678] name="value"
      body[9]: ExpressionStatement[680,692]
        expression: AssignmentExpression[680,691] operator="="
          left: Identifier[680,686] name="events"
          right: ArrayExpression[689,691]
      body[10]: ExpressionStatement[694,718]
        expression: AssignmentExpression[694,717] operator="&&="
          left: MemberExpression[694,705] computed
            object: CallExpression[694,700]
              callee: Identifier[694,698] name="base"
            property: Identifier[701,704] name="key"
          right: CallExpression[710,717]
            callee: Identifier[710,715] name="right"
      body[11]: ExpressionStatement[720,780]
        expression: CallExpression[720,779]
          callee: MemberExpression[720,731]
            object: Identifier[720,727] name="console"
            property: Identifier[728,731] name="log"
          arguments[0]: Literal[732,737] value="and" raw="\"and\""
          arguments[1]: CallExpression[739,752]
            callee: Identifier[739,745] name="String"
            arguments: Identifier[746,751] name="value"
          arguments[2]: Identifier[754,760] name="stored"
          arguments[3]: CallExpression[762,778]
            callee: MemberExpression[762,773]
              object: Identifier[762,768] name="events"
              property: Identifier[769,773] name="join"
            arguments: Literal[774,777] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
let events = [];
let stored;
const object =
  {
    get value() {
      events.push("get");
      return stored;
    },
    set value(value) {
      events.push("set:" + value);
      stored = value;
    }
  };
const key =
  {
    [Symbol.toPrimitive](hint) {
      events.push("key:" + hint);
      return "value";
    }
  };
function base() {
  events.push("base");
  return object;
}
function right() {
  events.push("right");
  return 7;
}
for (const value of [undefined, null, false, 0, 1]) {
  stored = value;
  events = [];
  base()[key] ??= right();
  console.log("nullish", String(value), stored, events.join("|"));
  stored = value;
  events = [];
  base()[key] ||= right();
  console.log("or", String(value), stored, events.join("|"));
  stored = value;
  events = [];
  base()[key] &&= right();
  console.log("and", String(value), stored, events.join("|"));
}
```

## prints {"mode":"minify"}: code

```
let events=[];let stored;const object={get value(){events.push("get");return stored},set value(value){events.push("set:"+value);stored=value}};const key={[Symbol.toPrimitive](hint){events.push("key:"+hint);return"value"}};function base(){events.push("base");return object}function right(){events.push("right");return 7}for(const value of[undefined,null,false,0,1]){stored=value;events=[];base()[key]??=right();console.log("nullish",String(value),stored,events.join("|"));stored=value;events=[];base()[key]||=right();console.log("or",String(value),stored,events.join("|"));stored=value;events=[];base()[key]&&=right();console.log("and",String(value),stored,events.join("|"))}
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
let events=[];let stored;const object={get value(){events.push("get");return stored},set value(value){events.push("set:"+value);stored=value}};const key={[Symbol.toPrimitive](hint){events.push("key:"+hint);return"value"}};function base(){events.push("base");return object}function right(){events.push("right");return 7}for(const value of[undefined,null,false,0,1]){stored=value;events=[];base()[key]??=right();console.log("nullish",String(value),stored,events.join("|"));stored=value;events=[];base()[key]||=right();console.log("or",String(value),stored,events.join("|"));stored=value;events=[];base()[key]&&=right();console.log("and",String(value),stored,events.join("|"))}
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
let events=[],stored;const object={get value(){return events.push("get"),stored},set value(value){events.push("set:"+value),stored=value}},key={[Symbol.toPrimitive]:hint=>(events.push("key:"+hint),"value")};function base(){return events.push("base"),object}function right(){return events.push("right"),7}for(let value of[void 0,null,!1,0,1])stored=value,events=[],base()[key]??=right(),console.log("nullish",String(value),stored,events.join("|")),stored=value,events=[],base()[key]||=right(),console.log("or",String(value),stored,events.join("|")),stored=value,events=[],base()[key]&&=right(),console.log("and",String(value),stored,events.join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
let e=[],t,s={get value(){return e.push("get"),t},set value(s){e.push("set:"+s),t=s}},n={[Symbol.toPrimitive]:t=>(e.push("key:"+t),"value")};function o(){return e.push("base"),s}function r(){return e.push("right"),7}for(let s of[void 0,null,!1,0,1])t=s,e=[],o()[n]??=r(),console.log("nullish",String(s),t,e.join("|")),t=s,e=[],o()[n]||=r(),console.log("or",String(s),t,e.join("|")),t=s,e=[],o()[n]&&=r(),console.log("and",String(s),t,e.join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
let events=[],stored;const object={get value(){return events.push("get"),stored},set value(value){events.push("set:"+value),stored=value}},key={[Symbol.toPrimitive]:hint=>(events.push("key:"+hint),"value")};function base(){return events.push("base"),object}function right(){return events.push("right"),7}for(let value of[void 0,null,!1,0,1])stored=value,events=[],base()[key]??=right(),console.log("nullish",String(value),stored,events.join("|")),stored=value,events=[],base()[key]||=right(),console.log("or",String(value),stored,events.join("|")),stored=value,events=[],base()[key]&&=right(),console.log("and",String(value),stored,events.join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
let events=[],stored
const object={get value(){events.push("get")
return stored},set value(e){events.push("set:"+e)
stored=e}},key={[Symbol.toPrimitive]:e=>(events.push("key:"+e),"value")}
function base(){events.push("base")
return object}function right(){events.push("right")
return 7}for(let e of[void 0,null,!1,0,1])stored=e,events=[],base()[key]??=right(),console.log("nullish",String(e),stored,events.join("|")),stored=e,events=[],base()[key]||=right(),console.log("or",String(e),stored,events.join("|")),stored=e,events=[],base()[key]&&=right(),console.log("and",String(e),stored,events.join("|"))

```

## prints {"mode":"copy"}: code

```
let events = [];
let stored;
const object = {
	get value() { events.push("get"); return stored; },
	set value(value) { events.push("set:" + value); stored = value; }
};
const key = { [Symbol.toPrimitive](hint) { events.push("key:" + hint); return "value"; } };
function base() { events.push("base"); return object; }
function right() { events.push("right"); return 7; }
for (const value of [undefined, null, false, 0, 1]) {
	stored = value; events = [];
	base()[key] ??= right();
	console.log("nullish", String(value), stored, events.join("|"));
	stored = value; events = [];
	base()[key] ||= right();
	console.log("or", String(value), stored, events.join("|"));
	stored = value; events = [];
	base()[key] &&= right();
	console.log("and", String(value), stored, events.join("|"));
}

```
