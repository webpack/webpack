## tokenizes: tokens

```
var[0,3] name[4,13] =[14,15] {[16,17] name[18,27] :[27,28] num[29,30] }[31,32] ;[32,33] var[34,37] name[38,44] =[45,46] name[47,53] .[53,54] name[54,60] ([60,61] name[61,70] )[70,71] ;[71,72] name[73,79] .[79,80] name[80,85] =[86,87] num[88,89] ;[89,90] name[91,97] .[97,98] name[98,104] =[105,106] num[107,108] ;[108,109] name[110,116] .[116,117] name[117,131] ([131,132] name[132,138] ,[138,139] string[140,148|141,147]="hidden" ,[148,149] {[150,151] name[152,157] :[157,158] num[159,160] ,[160,161] name[162,172] :[172,173] false[174,179] }[180,181] )[181,182] ;[182,183] name[184,191] .[191,192] name[192,195] ([195,196] name[196,202] .[202,203] name[203,207] ([207,208] name[208,214] )[214,215] .[215,216] name[216,220] ([220,221] string[221,224|222,223]="|" )[224,225] ,[225,226] string[227,238|228,237]="inherited" in[239,241] name[242,248] )[248,249] ;[249,250] delete[251,257] name[258,264] .[264,265] name[265,270] ;[270,271] name[272,278] .[278,279] name[279,284] =[285,286] num[287,288] ;[288,289] var[290,293] name[294,298] =[299,300] [[301,302] ][302,303] ;[303,304] for[305,308] ([309,310] var[310,313] name[314,317] in[318,320] name[321,327] )[327,328] name[329,333] .[333,334] name[334,338] ([338,339] name[339,342] +/-[343,344] string[345,348|346,347]=":" +/-[349,350] name[351,357] [[357,358] name[358,361] ][361,362] )[362,363] ;[363,364] name[365,372] .[372,373] name[373,376] ([376,377] name[377,381] .[381,382] name[382,386] ([386,387] string[387,390|388,389]="|" )[390,391] )[391,392] ;[392,393] name[394,400] .[400,401] name[401,415] ([415,416] name[416,422] ,[422,423] string[424,431|425,430]="fixed" ,[431,432] {[433,434] name[435,440] :[440,441] num[442,443] ,[443,444] name[445,457] :[457,458] false[459,464] }[465,466] )[466,467] ;[467,468] name[469,476] .[476,477] name[477,480] ([480,481] delete[481,487] name[488,494] .[494,495] name[495,500] ,[500,501] name[502,508] .[508,509] name[509,514] )[514,515] ;[515,516] ([517,518] function[518,526] ([527,528] )[528,529] {[530,531] string[533,545|534,544]="use strict" ;[545,546] try[548,551] {[552,553] delete[554,560] name[561,567] .[567,568] name[568,573] ;[573,574] }[575,576] catch[577,582] ([583,584] name[584,589] )[589,590] {[591,592] name[593,600] .[600,601] name[601,604] ([604,605] name[605,610] .[610,611] name[611,615] )[615,616] ;[616,617] }[618,619] }[620,621] )[621,622] ([622,623] )[623,624] ;[624,625] name[626,633] .[633,634] name[634,637] ([637,638] name[638,644] .[644,645] name[645,664] ([664,665] name[665,671] )[671,672] .[672,673] name[673,677] ([677,678] string[678,681|679,680]="|" )[681,682] )[682,683] ;[683,684] end=685
```

## parses: tree

```
Program[0,685] sourceType="module"
  body[0]: VariableDeclaration[0,33] kind="var"
    declarations: VariableDeclarator[4,32]
      id: Identifier[4,13] name="prototype"
      init: ObjectExpression[16,32]
        properties: Property[18,30] kind="init"
          key: Identifier[18,27] name="inherited"
          value: Literal[29,30] value=1 raw="1"
  body[1]: VariableDeclaration[34,72] kind="var"
    declarations: VariableDeclarator[38,71]
      id: Identifier[38,44] name="object"
      init: CallExpression[47,71]
        callee: MemberExpression[47,60]
          object: Identifier[47,53] name="Object"
          property: Identifier[54,60] name="create"
        arguments: Identifier[61,70] name="prototype"
  body[2]: ExpressionStatement[73,90]
    expression: AssignmentExpression[73,89] operator="="
      left: MemberExpression[73,85]
        object: Identifier[73,79] name="object"
        property: Identifier[80,85] name="first"
      right: Literal[88,89] value=2 raw="2"
  body[3]: ExpressionStatement[91,109]
    expression: AssignmentExpression[91,108] operator="="
      left: MemberExpression[91,104]
        object: Identifier[91,97] name="object"
        property: Identifier[98,104] name="second"
      right: Literal[107,108] value=3 raw="3"
  body[4]: ExpressionStatement[110,183]
    expression: CallExpression[110,182]
      callee: MemberExpression[110,131]
        object: Identifier[110,116] name="Object"
        property: Identifier[117,131] name="defineProperty"
      arguments[0]: Identifier[132,138] name="object"
      arguments[1]: Literal[140,148] value="hidden" raw="\"hidden\""
      arguments[2]: ObjectExpression[150,181]
        properties[0]: Property[152,160] kind="init"
          key: Identifier[152,157] name="value"
          value: Literal[159,160] value=4 raw="4"
        properties[1]: Property[162,179] kind="init"
          key: Identifier[162,172] name="enumerable"
          value: Literal[174,179] value=false raw="false"
  body[5]: ExpressionStatement[184,250]
    expression: CallExpression[184,249]
      callee: MemberExpression[184,195]
        object: Identifier[184,191] name="console"
        property: Identifier[192,195] name="log"
      arguments[0]: CallExpression[196,225]
        callee: MemberExpression[196,220]
          object: CallExpression[196,215]
            callee: MemberExpression[196,207]
              object: Identifier[196,202] name="Object"
              property: Identifier[203,207] name="keys"
            arguments: Identifier[208,214] name="object"
          property: Identifier[216,220] name="join"
        arguments: Literal[221,224] value="|" raw="\"|\""
      arguments[1]: BinaryExpression[227,248] operator="in"
        left: Literal[227,238] value="inherited" raw="\"inherited\""
        right: Identifier[242,248] name="object"
  body[6]: ExpressionStatement[251,271]
    expression: UnaryExpression[251,270] prefix operator="delete"
      argument: MemberExpression[258,270]
        object: Identifier[258,264] name="object"
        property: Identifier[265,270] name="first"
  body[7]: ExpressionStatement[272,289]
    expression: AssignmentExpression[272,288] operator="="
      left: MemberExpression[272,284]
        object: Identifier[272,278] name="object"
        property: Identifier[279,284] name="first"
      right: Literal[287,288] value=5 raw="5"
  body[8]: VariableDeclaration[290,304] kind="var"
    declarations: VariableDeclarator[294,303]
      id: Identifier[294,298] name="keys"
      init: ArrayExpression[301,303]
  body[9]: ForInStatement[305,364]
    left: VariableDeclaration[310,317] kind="var"
      declarations: VariableDeclarator[314,317]
        id: Identifier[314,317] name="key"
    right: Identifier[321,327] name="object"
    body: ExpressionStatement[329,364]
      expression: CallExpression[329,363]
        callee: MemberExpression[329,338]
          object: Identifier[329,333] name="keys"
          property: Identifier[334,338] name="push"
        arguments: BinaryExpression[339,362] operator="+"
          left: BinaryExpression[339,348] operator="+"
            left: Identifier[339,342] name="key"
            right: Literal[345,348] value=":" raw="\":\""
          right: MemberExpression[351,362] computed
            object: Identifier[351,357] name="object"
            property: Identifier[358,361] name="key"
  body[10]: ExpressionStatement[365,393]
    expression: CallExpression[365,392]
      callee: MemberExpression[365,376]
        object: Identifier[365,372] name="console"
        property: Identifier[373,376] name="log"
      arguments: CallExpression[377,391]
        callee: MemberExpression[377,386]
          object: Identifier[377,381] name="keys"
          property: Identifier[382,386] name="join"
        arguments: Literal[387,390] value="|" raw="\"|\""
  body[11]: ExpressionStatement[394,468]
    expression: CallExpression[394,467]
      callee: MemberExpression[394,415]
        object: Identifier[394,400] name="Object"
        property: Identifier[401,415] name="defineProperty"
      arguments[0]: Identifier[416,422] name="object"
      arguments[1]: Literal[424,431] value="fixed" raw="\"fixed\""
      arguments[2]: ObjectExpression[433,466]
        properties[0]: Property[435,443] kind="init"
          key: Identifier[435,440] name="value"
          value: Literal[442,443] value=6 raw="6"
        properties[1]: Property[445,464] kind="init"
          key: Identifier[445,457] name="configurable"
          value: Literal[459,464] value=false raw="false"
  body[12]: ExpressionStatement[469,516]
    expression: CallExpression[469,515]
      callee: MemberExpression[469,480]
        object: Identifier[469,476] name="console"
        property: Identifier[477,480] name="log"
      arguments[0]: UnaryExpression[481,500] prefix operator="delete"
        argument: MemberExpression[488,500]
          object: Identifier[488,494] name="object"
          property: Identifier[495,500] name="fixed"
      arguments[1]: MemberExpression[502,514]
        object: Identifier[502,508] name="object"
        property: Identifier[509,514] name="fixed"
  body[13]: ExpressionStatement[517,625]
    expression: CallExpression[517,624]
      callee: FunctionExpression[518,621]
        body: BlockStatement[530,621]
          body[0]: ExpressionStatement[533,546] directive="use strict"
            expression: Literal[533,545] value="use strict" raw="\"use strict\""
          body[1]: TryStatement[548,619]
            block: BlockStatement[552,576]
              body: ExpressionStatement[554,574]
                expression: UnaryExpression[554,573] prefix operator="delete"
                  argument: MemberExpression[561,573]
                    object: Identifier[561,567] name="object"
                    property: Identifier[568,573] name="fixed"
            handler: CatchClause[577,619]
              param: Identifier[584,589] name="error"
              body: BlockStatement[591,619]
                body: ExpressionStatement[593,617]
                  expression: CallExpression[593,616]
                    callee: MemberExpression[593,604]
                      object: Identifier[593,600] name="console"
                      property: Identifier[601,604] name="log"
                    arguments: MemberExpression[605,615]
                      object: Identifier[605,610] name="error"
                      property: Identifier[611,615] name="name"
  body[14]: ExpressionStatement[626,684]
    expression: CallExpression[626,683]
      callee: MemberExpression[626,637]
        object: Identifier[626,633] name="console"
        property: Identifier[634,637] name="log"
      arguments: CallExpression[638,682]
        callee: MemberExpression[638,677]
          object: CallExpression[638,672]
            callee: MemberExpression[638,664]
              object: Identifier[638,644] name="Object"
              property: Identifier[645,664] name="getOwnPropertyNames"
            arguments: Identifier[665,671] name="object"
          property: Identifier[673,677] name="join"
        arguments: Literal[678,681] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
var prototype = { inherited: 1 };
var object = Object.create(prototype);
object.first = 2;
object.second = 3;
Object.defineProperty(object, "hidden", { value: 4, enumerable: false });
console.log(Object.keys(object).join("|"), "inherited" in object);
delete object.first;
object.first = 5;
var keys = [];
for (var key in object) keys.push(key + ":" + object[key]);
console.log(keys.join("|"));
Object.defineProperty(object, "fixed", { value: 6, configurable: false });
console.log(delete object.fixed, object.fixed);
(
  function () {
    "use strict";
    try {
      delete object.fixed;
    } catch (error) {
      console.log(error.name);
    }
  }
)();
console.log(Object.getOwnPropertyNames(object).join("|"));
```

## prints {"mode":"minify"}: code

```
var prototype={inherited:1};var object=Object.create(prototype);object.first=2;object.second=3;Object.defineProperty(object,"hidden",{value:4,enumerable:false});console.log(Object.keys(object).join("|"),"inherited"in object);delete object.first;object.first=5;var keys=[];for(var key in object)keys.push(key+":"+object[key]);console.log(keys.join("|"));Object.defineProperty(object,"fixed",{value:6,configurable:false});console.log(delete object.fixed,object.fixed);(function(){"use strict";try{delete object.fixed}catch(error){console.log(error.name)}})();console.log(Object.getOwnPropertyNames(object).join("|"));
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
var prototype={inherited:1};var object=Object.create(prototype);object.first=2;object.second=3;Object.defineProperty(object,"hidden",{value:4,enumerable:false});console.log(Object.keys(object).join("|"),"inherited"in object);delete object.first;object.first=5;var keys=[];for(var key in object)keys.push(key+":"+object[key]);console.log(keys.join("|"));Object.defineProperty(object,"fixed",{value:6,configurable:false});console.log(delete object.fixed,object.fixed);(function(){"use strict";try{delete object.fixed}catch(error){console.log(error.name)}})();console.log(Object.getOwnPropertyNames(object).join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
var prototype={inherited:1},object=Object.create(prototype);object.first=2;object.second=3;Object.defineProperty(object,"hidden",{value:4,enumerable:!1});console.log(Object.keys(object).join("|"),"inherited"in object);delete object.first;object.first=5;var keys=[];for(var key in object)keys.push(key+":"+object[key]);console.log(keys.join("|"));Object.defineProperty(object,"fixed",{value:6,configurable:!1});console.log(delete object.fixed,object.fixed);(function(){"use strict";try{delete object.fixed}catch(error){console.log(error.name)}})();console.log(Object.getOwnPropertyNames(object).join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
var e=Object.create({inherited:1});e.first=2;e.second=3;Object.defineProperty(e,"hidden",{value:4,enumerable:!1});console.log(Object.keys(e).join("|"),"inherited"in e);delete e.first;e.first=5;var o=[];for(var t in e)o.push(t+":"+e[t]);console.log(o.join("|"));Object.defineProperty(e,"fixed",{value:6,configurable:!1});console.log(delete e.fixed,e.fixed);(function(){"use strict";try{delete e.fixed}catch(e){console.log(e.name)}})();console.log(Object.getOwnPropertyNames(e).join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
var prototype={inherited:1},object=Object.create(prototype);object.first=2;object.second=3;Object.defineProperty(object,"hidden",{value:4,enumerable:!1});console.log(Object.keys(object).join("|"),"inherited"in object);delete object.first;object.first=5;var keys=[];for(var key in object)keys.push(key+":"+object[key]);console.log(keys.join("|"));Object.defineProperty(object,"fixed",{value:6,configurable:!1});console.log(delete object.fixed,object.fixed);(function(){"use strict";try{delete object.fixed}catch(error){console.log(error.name)}})();console.log(Object.getOwnPropertyNames(object).join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
var prototype={inherited:1},object=Object.create(prototype)
object.first=2
object.second=3
Object.defineProperty(object,"hidden",{value:4,enumerable:!1})
console.log(Object.keys(object).join("|"),"inherited"in object)
delete object.first
object.first=5
var keys=[]
for(var key in object)keys.push(key+":"+object[key])
console.log(keys.join("|"))
Object.defineProperty(object,"fixed",{value:6,configurable:!1})
console.log(delete object.fixed,object.fixed)
!function(){"use strict"
try{delete object.fixed}catch(e){console.log(e.name)}}()
console.log(Object.getOwnPropertyNames(object).join("|"))

```

## prints {"mode":"copy"}: code

```
var prototype = { inherited: 1 };
var object = Object.create(prototype);
object.first = 2;
object.second = 3;
Object.defineProperty(object, "hidden", { value: 4, enumerable: false });
console.log(Object.keys(object).join("|"), "inherited" in object);
delete object.first;
object.first = 5;
var keys = [];
for (var key in object) keys.push(key + ":" + object[key]);
console.log(keys.join("|"));
Object.defineProperty(object, "fixed", { value: 6, configurable: false });
console.log(delete object.fixed, object.fixed);
(function () {
	"use strict";
	try { delete object.fixed; } catch (error) { console.log(error.name); }
})();
console.log(Object.getOwnPropertyNames(object).join("|"));

```
