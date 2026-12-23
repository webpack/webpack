## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] string[8,15|9,14]="outer" ;[15,16] var[17,20] name[21,26] =[27,28] class[29,34] name[35,40] {[41,42] name[43,49] name[50,54] =[55,56] name[57,58] ;[58,59] name[60,66] name[67,73] =[74,75] class[76,81] extends[82,89] name[90,95] {[96,97] }[97,98] ;[98,99] }[100,101] ;[101,102] name[103,110] .[110,111] name[111,114] ([114,115] name[115,120] .[120,121] name[121,125] ,[125,126] name[127,133] .[133,134] name[134,148] ([148,149] name[149,154] .[154,155] name[155,161] .[161,162] name[162,171] )[171,172] ==/!=/===/!==[173,176] name[177,182] .[182,183] name[183,192] )[192,193] ;[193,194] var[195,198] name[199,205] =[206,207] class[208,213] name[214,220] {[221,222] name[223,229] name[230,236] =[237,238] class[239,244] extends[245,252] name[253,259] {[260,261] }[261,262] ;[262,263] }[264,265] ;[265,266] name[267,274] .[274,275] name[275,278] ([278,279] name[279,285] .[285,286] name[286,300] ([300,301] name[301,307] .[307,308] name[308,314] .[314,315] name[315,324] )[324,325] ==/!=/===/!==[326,329] name[330,336] .[336,337] name[337,346] )[346,347] ;[347,348] var[349,352] name[353,359] =[360,361] [[362,363] ][363,364] ;[364,365] function[366,374] name[375,378] ([378,379] name[379,383] )[383,384] {[385,386] return[387,393] {[394,395] name[396,404] :[404,405] function[406,414] ([414,415] )[415,416] {[417,418] name[419,425] .[425,426] name[426,430] ([430,431] name[431,435] )[435,436] ;[436,437] return[438,444] name[445,449] ;[449,450] }[451,452] }[453,454] ;[454,455] }[456,457] try[458,461] {[462,463] var[464,467] name[468,475] =[476,477] class[478,483] name[484,491] {[492,493] name[494,500] [[501,502] name[502,505] ([505,506] string[506,517|507,516]="prototype" )[517,518] ][518,519] =[520,521] class[522,527] extends[528,535] name[536,543] {[544,545] }[545,546] ;[546,547] }[548,549] ;[549,550] }[551,552] catch[553,558] ([559,560] name[560,565] )[565,566] {[567,568] name[569,576] .[576,577] name[577,580] ([580,581] name[581,586] .[586,587] name[587,591] )[591,592] ;[592,593] }[594,595] var[596,599] name[600,608] =[609,610] class[611,616] name[617,625] {[626,627] [[628,629] name[629,632] ([632,633] string[633,643|634,642]="instance" )[643,644] ][644,645] ([645,646] )[646,647] {[648,649] }[649,650] name[651,657] name[658,664] =[665,666] class[667,672] extends[673,680] name[681,689] {[690,691] }[691,692] ;[692,693] }[694,695] ;[695,696] name[697,704] .[704,705] name[705,708] ([708,709] typeof[709,715] new[716,719] name[720,728] ([728,729] )[729,730] .[730,731] name[731,739] ,[739,740] name[741,747] .[747,748] name[748,762] ([762,763] name[763,771] .[771,772] name[772,778] .[778,779] name[779,788] )[788,789] ==/!=/===/!==[790,793] name[794,802] .[802,803] name[803,812] ,[812,813] name[814,820] .[820,821] name[821,825] ([825,826] string[826,829|827,828]="," )[829,830] )[830,831] ;[831,832] try[833,836] {[837,838] var[839,842] name[843,851] =[852,853] class[854,859] name[860,868] {[869,870] name[871,877] name[878,884] =[885,886] class[887,892] name[893,901] extends[902,909] name[910,918] {[919,920] }[920,921] ;[921,922] }[923,924] ;[924,925] }[926,927] catch[928,933] ([934,935] name[935,940] )[940,941] {[942,943] name[944,951] .[951,952] name[952,955] ([955,956] name[956,961] .[961,962] name[962,966] )[966,967] ;[967,968] }[969,970] end=971
```

## parses: tree

```
Program[0,971] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,5] name="e"
      init: Literal[8,15] value="outer" raw="'outer'"
  body[1]: VariableDeclaration[17,102] kind="var"
    declarations: VariableDeclarator[21,101]
      id: Identifier[21,26] name="First"
      init: ClassExpression[29,101]
        id: Identifier[35,40] name="First"
        body: ClassBody[41,101]
          body[0]: PropertyDefinition[43,59] static
            key: Identifier[50,54] name="prop"
            value: Identifier[57,58] name="e"
          body[1]: PropertyDefinition[60,99] static
            key: Identifier[67,73] name="Nested"
            value: ClassExpression[76,98]
              superClass: Identifier[90,95] name="First"
              body: ClassBody[96,98]
  body[2]: ExpressionStatement[103,194]
    expression: CallExpression[103,193]
      callee: MemberExpression[103,114]
        object: Identifier[103,110] name="console"
        property: Identifier[111,114] name="log"
      arguments[0]: MemberExpression[115,125]
        object: Identifier[115,120] name="First"
        property: Identifier[121,125] name="prop"
      arguments[1]: BinaryExpression[127,192] operator="==="
        left: CallExpression[127,172]
          callee: MemberExpression[127,148]
            object: Identifier[127,133] name="Object"
            property: Identifier[134,148] name="getPrototypeOf"
          arguments: MemberExpression[149,171]
            object: MemberExpression[149,161]
              object: Identifier[149,154] name="First"
              property: Identifier[155,161] name="Nested"
            property: Identifier[162,171] name="prototype"
        right: MemberExpression[177,192]
          object: Identifier[177,182] name="First"
          property: Identifier[183,192] name="prototype"
  body[3]: VariableDeclaration[195,266] kind="var"
    declarations: VariableDeclarator[199,265]
      id: Identifier[199,205] name="Second"
      init: ClassExpression[208,265]
        id: Identifier[214,220] name="Second"
        body: ClassBody[221,265]
          body: PropertyDefinition[223,263] static
            key: Identifier[230,236] name="Nested"
            value: ClassExpression[239,262]
              superClass: Identifier[253,259] name="Second"
              body: ClassBody[260,262]
  body[4]: ExpressionStatement[267,348]
    expression: CallExpression[267,347]
      callee: MemberExpression[267,278]
        object: Identifier[267,274] name="console"
        property: Identifier[275,278] name="log"
      arguments: BinaryExpression[279,346] operator="==="
        left: CallExpression[279,325]
          callee: MemberExpression[279,300]
            object: Identifier[279,285] name="Object"
            property: Identifier[286,300] name="getPrototypeOf"
          arguments: MemberExpression[301,324]
            object: MemberExpression[301,314]
              object: Identifier[301,307] name="Second"
              property: Identifier[308,314] name="Nested"
            property: Identifier[315,324] name="prototype"
        right: MemberExpression[330,346]
          object: Identifier[330,336] name="Second"
          property: Identifier[337,346] name="prototype"
  body[5]: VariableDeclaration[349,365] kind="var"
    declarations: VariableDeclarator[353,364]
      id: Identifier[353,359] name="events"
      init: ArrayExpression[362,364]
  body[6]: FunctionDeclaration[366,457]
    id: Identifier[375,378] name="key"
    params: Identifier[379,383] name="name"
    body: BlockStatement[385,457]
      body: ReturnStatement[387,455]
        argument: ObjectExpression[394,454]
          properties: Property[396,452] kind="init"
            key: Identifier[396,404] name="toString"
            value: FunctionExpression[406,452]
              body: BlockStatement[417,452]
                body[0]: ExpressionStatement[419,437]
                  expression: CallExpression[419,436]
                    callee: MemberExpression[419,430]
                      object: Identifier[419,425] name="events"
                      property: Identifier[426,430] name="push"
                    arguments: Identifier[431,435] name="name"
                body[1]: ReturnStatement[438,450]
                  argument: Identifier[445,449] name="name"
  body[7]: TryStatement[458,595]
    block: BlockStatement[462,552]
      body: VariableDeclaration[464,550] kind="var"
        declarations: VariableDeclarator[468,549]
          id: Identifier[468,475] name="Invalid"
          init: ClassExpression[478,549]
            id: Identifier[484,491] name="Invalid"
            body: ClassBody[492,549]
              body: PropertyDefinition[494,547] computed static
                key: CallExpression[502,518]
                  callee: Identifier[502,505] name="key"
                  arguments: Literal[506,517] value="prototype" raw="'prototype'"
                value: ClassExpression[522,546]
                  superClass: Identifier[536,543] name="Invalid"
                  body: ClassBody[544,546]
    handler: CatchClause[553,595]
      param: Identifier[560,565] name="error"
      body: BlockStatement[567,595]
        body: ExpressionStatement[569,593]
          expression: CallExpression[569,592]
            callee: MemberExpression[569,580]
              object: Identifier[569,576] name="console"
              property: Identifier[577,580] name="log"
            arguments: MemberExpression[581,591]
              object: Identifier[581,586] name="error"
              property: Identifier[587,591] name="name"
  body[8]: VariableDeclaration[596,696] kind="var"
    declarations: VariableDeclarator[600,695]
      id: Identifier[600,608] name="Instance"
      init: ClassExpression[611,695]
        id: Identifier[617,625] name="Instance"
        body: ClassBody[626,695]
          body[0]: MethodDefinition[628,650] computed kind="method"
            key: CallExpression[629,644]
              callee: Identifier[629,632] name="key"
              arguments: Literal[633,643] value="instance" raw="'instance'"
            value: FunctionExpression[645,650]
              body: BlockStatement[648,650]
          body[1]: PropertyDefinition[651,693] static
            key: Identifier[658,664] name="Nested"
            value: ClassExpression[667,692]
              superClass: Identifier[681,689] name="Instance"
              body: ClassBody[690,692]
  body[9]: ExpressionStatement[697,832]
    expression: CallExpression[697,831]
      callee: MemberExpression[697,708]
        object: Identifier[697,704] name="console"
        property: Identifier[705,708] name="log"
      arguments[0]: UnaryExpression[709,739] prefix operator="typeof"
        argument: MemberExpression[716,739]
          object: NewExpression[716,730]
            callee: Identifier[720,728] name="Instance"
          property: Identifier[731,739] name="instance"
      arguments[1]: BinaryExpression[741,812] operator="==="
        left: CallExpression[741,789]
          callee: MemberExpression[741,762]
            object: Identifier[741,747] name="Object"
            property: Identifier[748,762] name="getPrototypeOf"
          arguments: MemberExpression[763,788]
            object: MemberExpression[763,778]
              object: Identifier[763,771] name="Instance"
              property: Identifier[772,778] name="Nested"
            property: Identifier[779,788] name="prototype"
        right: MemberExpression[794,812]
          object: Identifier[794,802] name="Instance"
          property: Identifier[803,812] name="prototype"
      arguments[2]: CallExpression[814,830]
        callee: MemberExpression[814,825]
          object: Identifier[814,820] name="events"
          property: Identifier[821,825] name="join"
        arguments: Literal[826,829] value="," raw="','"
  body[10]: TryStatement[833,970]
    block: BlockStatement[837,927]
      body: VariableDeclaration[839,925] kind="var"
        declarations: VariableDeclarator[843,924]
          id: Identifier[843,851] name="DeadZone"
          init: ClassExpression[854,924]
            id: Identifier[860,868] name="DeadZone"
            body: ClassBody[869,924]
              body: PropertyDefinition[871,922] static
                key: Identifier[878,884] name="Nested"
                value: ClassExpression[887,921]
                  id: Identifier[893,901] name="DeadZone"
                  superClass: Identifier[910,918] name="DeadZone"
                  body: ClassBody[919,921]
    handler: CatchClause[928,970]
      param: Identifier[935,940] name="error"
      body: BlockStatement[942,970]
        body: ExpressionStatement[944,968]
          expression: CallExpression[944,967]
            callee: MemberExpression[944,955]
              object: Identifier[944,951] name="console"
              property: Identifier[952,955] name="log"
            arguments: MemberExpression[956,966]
              object: Identifier[956,961] name="error"
              property: Identifier[962,966] name="name"
```

## prints {"mode":"beautify"}: code

```
var e = "outer";
var First = class First {
  static prop=e;
  static Nested=class extends First {};
};
console.log(
  First.prop,
  Object.getPrototypeOf(First.Nested.prototype) === First.prototype
);
var Second = class Second {
  static Nested=class extends Second {};
};
console.log(
  Object.getPrototypeOf(Second.Nested.prototype) === Second.prototype
);
var events = [];
function key(name) {
  return {
    toString: function () {
      events.push(name);
      return name;
    },
  };
}
try {
  var Invalid = class Invalid {
    static [key("prototype")]=class extends Invalid {};
  };
} catch (error) {
  console.log(error.name);
}
var Instance = class Instance {
  [key("instance")]() {}
  static Nested=class extends Instance {};
};
console.log(
  typeof (new Instance()).instance,
  Object.getPrototypeOf(Instance.Nested.prototype) === Instance.prototype,
  events.join(",")
);
try {
  var DeadZone = class DeadZone {
    static Nested=class DeadZone extends DeadZone {};
  };
} catch (error) {
  console.log(error.name);
}
```

## prints {"mode":"minify"}: code

```
var e="outer";var First=class First{static prop=e;static Nested=class extends First{}};console.log(First.prop,Object.getPrototypeOf(First.Nested.prototype)===First.prototype);var Second=class Second{static Nested=class extends Second{}};console.log(Object.getPrototypeOf(Second.Nested.prototype)===Second.prototype);var events=[];function key(name){return{toString:function(){events.push(name);return name}}}try{var Invalid=class Invalid{static[key("prototype")]=class extends Invalid{}}}catch(error){console.log(error.name)}var Instance=class Instance{[key("instance")](){}static Nested=class extends Instance{}};console.log(typeof(new Instance).instance,Object.getPrototypeOf(Instance.Nested.prototype)===Instance.prototype,events.join(","));try{var DeadZone=class DeadZone{static Nested=class DeadZone extends DeadZone{}}}catch(error){console.log(error.name)}
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify"}: code

```
var e=`outer`,First=class t{static prop=e;static Nested=class extends t{}};console.log(First.prop,Object.getPrototypeOf(First.Nested.prototype)===First.prototype);var Second=class e{static Nested=class extends e{}};console.log(Object.getPrototypeOf(Second.Nested.prototype)===Second.prototype);var events=[];function key(t){return{toString:function(){return events.push(t),t}}}try{var Invalid=class t{static[key(`prototype`)]=class extends t{}}}catch(t){console.log(t.name)}var Instance=class e{[key(`instance`)](){}static Nested=class extends e{}};console.log(typeof(new Instance).instance,Object.getPrototypeOf(Instance.Nested.prototype)===Instance.prototype,events.join(`,`));try{var DeadZone=class{static Nested=class t extends t{}}}catch(t){console.log(t.name)}
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":{"reserved":["e"]},"module":false,"ecma":2020,"mode":"minify"}: code

```
var e=`outer`,First=class t{static prop=e;static Nested=class extends t{}};console.log(First.prop,Object.getPrototypeOf(First.Nested.prototype)===First.prototype);var Second=class t{static Nested=class extends t{}};console.log(Object.getPrototypeOf(Second.Nested.prototype)===Second.prototype);var events=[];function key(t){return{toString:function(){return events.push(t),t}}}try{var Invalid=class t{static[key(`prototype`)]=class extends t{}}}catch(t){console.log(t.name)}var Instance=class t{[key(`instance`)](){}static Nested=class extends t{}};console.log(typeof(new Instance).instance,Object.getPrototypeOf(Instance.Nested.prototype)===Instance.prototype,events.join(`,`));try{var DeadZone=class{static Nested=class t extends t{}}}catch(t){console.log(t.name)}
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"keep_classnames":true,"mode":"minify"}: code

```
var e=`outer`,First=class First{static prop=e;static Nested=class extends First{}};console.log(First.prop,Object.getPrototypeOf(First.Nested.prototype)===First.prototype);var Second=class Second{static Nested=class extends Second{}};console.log(Object.getPrototypeOf(Second.Nested.prototype)===Second.prototype);var events=[];function key(t){return{toString:function(){return events.push(t),t}}}try{var Invalid=class Invalid{static[key(`prototype`)]=class extends Invalid{}}}catch(t){console.log(t.name)}var Instance=class Instance{[key(`instance`)](){}static Nested=class extends Instance{}};console.log(typeof(new Instance).instance,Object.getPrototypeOf(Instance.Nested.prototype)===Instance.prototype,events.join(`,`));try{var DeadZone=class DeadZone{static Nested=class DeadZone extends DeadZone{}}}catch(t){console.log(t.name)}
```

## prints {"compress":false,"mangle":true,"module":false,"ecma":2020,"mode":"minify"}: code

```
var e="outer";var First=class t{static prop=e;static Nested=class extends t{}};console.log(First.prop,Object.getPrototypeOf(First.Nested.prototype)===First.prototype);var Second=class e{static Nested=class extends e{}};console.log(Object.getPrototypeOf(Second.Nested.prototype)===Second.prototype);var events=[];function key(t){return{toString:function(){events.push(t);return t}}}try{var Invalid=class t{static[key("prototype")]=class extends t{}}}catch(t){console.log(t.name)}var Instance=class e{[key("instance")](){}static Nested=class extends e{}};console.log(typeof(new Instance).instance,Object.getPrototypeOf(Instance.Nested.prototype)===Instance.prototype,events.join(","));try{var DeadZone=class t{static Nested=class t extends t{}}}catch(t){console.log(t.name)}
```

## prints {"mode":"copy"}: code

```
var e = 'outer';
var First = class First { static prop = e; static Nested = class extends First {}; };
console.log(First.prop, Object.getPrototypeOf(First.Nested.prototype) === First.prototype);
var Second = class Second { static Nested = class extends Second {}; };
console.log(Object.getPrototypeOf(Second.Nested.prototype) === Second.prototype);
var events = [];
function key(name) { return { toString: function() { events.push(name); return name; } }; }
try { var Invalid = class Invalid { static [key('prototype')] = class extends Invalid {}; }; } catch (error) { console.log(error.name); }
var Instance = class Instance { [key('instance')]() {} static Nested = class extends Instance {}; };
console.log(typeof new Instance().instance, Object.getPrototypeOf(Instance.Nested.prototype) === Instance.prototype, events.join(','));
try { var DeadZone = class DeadZone { static Nested = class DeadZone extends DeadZone {}; }; } catch (error) { console.log(error.name); }

```

## prints {"mode":"minify","compress":true,"mangle":true,"ecma":2020}: code

```
var e=`outer`,First=class t{static prop=e;static Nested=class extends t{}};console.log(First.prop,Object.getPrototypeOf(First.Nested.prototype)===First.prototype);var Second=class e{static Nested=class extends e{}};console.log(Object.getPrototypeOf(Second.Nested.prototype)===Second.prototype);var events=[];function key(t){return{toString:function(){return events.push(t),t}}}try{var Invalid=class t{static[key(`prototype`)]=class extends t{}}}catch(t){console.log(t.name)}var Instance=class e{[key(`instance`)](){}static Nested=class extends e{}};console.log(typeof(new Instance).instance,Object.getPrototypeOf(Instance.Nested.prototype)===Instance.prototype,events.join(`,`));try{var DeadZone=class{static Nested=class t extends t{}}}catch(t){console.log(t.name)}
```

## prints {"mode":"minify","compress":true,"mangle":{"reserved":["e"]},"ecma":2020}: code

```
var e=`outer`,First=class t{static prop=e;static Nested=class extends t{}};console.log(First.prop,Object.getPrototypeOf(First.Nested.prototype)===First.prototype);var Second=class t{static Nested=class extends t{}};console.log(Object.getPrototypeOf(Second.Nested.prototype)===Second.prototype);var events=[];function key(t){return{toString:function(){return events.push(t),t}}}try{var Invalid=class t{static[key(`prototype`)]=class extends t{}}}catch(t){console.log(t.name)}var Instance=class t{[key(`instance`)](){}static Nested=class extends t{}};console.log(typeof(new Instance).instance,Object.getPrototypeOf(Instance.Nested.prototype)===Instance.prototype,events.join(`,`));try{var DeadZone=class{static Nested=class t extends t{}}}catch(t){console.log(t.name)}
```
