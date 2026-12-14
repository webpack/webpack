## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] [[13,14] ][14,15] ;[15,16] function[17,25] name[26,31] ([31,32] name[32,37] ,[37,38] name[39,45] )[45,46] {[47,48] return[50,56] {[57,58] name[61,68] :[68,69] function[70,78] ([79,80] )[80,81] {[82,83] name[84,90] .[90,91] name[91,95] ([95,96] name[96,101] +/-[102,103] string[104,112|105,111]=":value" )[112,113] ;[113,114] return[115,121] name[122,128] ;[128,129] }[130,131] ,[131,132] name[135,143] :[143,144] function[145,153] ([154,155] )[155,156] {[157,158] name[159,165] .[165,166] name[166,170] ([170,171] name[171,176] +/-[177,178] string[179,188|180,187]=":string" )[188,189] ;[189,190] return[191,197] name[198,203] ;[203,204] }[205,206] }[208,209] ;[209,210] }[211,212] var[213,216] name[217,222] =[223,224] name[225,230] ([230,231] string[231,238|232,237]="first" ,[238,239] num[240,241] )[241,242] ;[242,243] var[244,247] name[248,254] =[255,256] name[257,262] ([262,263] string[263,271|264,270]="second" ,[271,272] num[273,274] )[274,275] ;[275,276] name[277,284] .[284,285] name[285,288] ([288,289] name[289,294] +/-[295,296] name[297,303] ,[303,304] name[305,310] </>/<=/>=[311,312] name[313,319] ,[319,320] name[321,326] ==/!=/===/!==[327,329] num[330,331] )[331,332] ;[332,333] var[334,337] name[338,344] =[345,346] {[347,348] }[348,349] ;[349,350] name[351,357] [[357,358] name[358,363] ][363,364] =[365,366] name[367,373] ;[373,374] name[375,382] .[382,383] name[383,386] ([386,387] name[387,393] .[393,394] name[394,399] ==/!=/===/!==[400,403] name[404,410] ,[410,411] name[412,418] ([418,419] name[419,424] )[424,425] ,[425,426] name[427,433] ([433,434] name[434,440] )[440,441] )[441,442] ;[442,443] var[444,447] name[448,454] =[455,456] {[457,458] name[460,467] :[467,468] function[469,477] ([478,479] )[479,480] {[481,482] name[483,489] .[489,490] name[490,494] ([494,495] string[495,506|496,505]="bad:value" )[506,507] ;[507,508] return[509,515] {[516,517] }[517,518] ;[518,519] }[520,521] ,[521,522] name[524,532] :[532,533] function[534,542] ([543,544] )[544,545] {[546,547] name[548,554] .[554,555] name[555,559] ([559,560] string[560,572|561,571]="bad:string" )[572,573] ;[573,574] return[575,581] {[582,583] }[583,584] ;[584,585] }[586,587] }[588,589] ;[589,590] try[591,594] {[595,596] name[597,604] .[604,605] name[605,608] ([608,609] +/-[609,610] name[610,616] )[616,617] ;[617,618] }[619,620] catch[621,626] ([627,628] name[628,633] )[633,634] {[635,636] name[637,644] .[644,645] name[645,648] ([648,649] name[649,654] .[654,655] name[655,659] )[659,660] ;[660,661] }[662,663] name[664,671] .[671,672] name[672,675] ([675,676] name[676,682] .[682,683] name[683,687] ([687,688] string[688,691|689,690]="|" )[691,692] )[692,693] ;[693,694] end=695
```

## parses: tree

```
Program[0,695] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,10] name="events"
      init: ArrayExpression[13,15]
  body[1]: FunctionDeclaration[17,212]
    id: Identifier[26,31] name="value"
    params[0]: Identifier[32,37] name="label"
    params[1]: Identifier[39,45] name="number"
    body: BlockStatement[47,212]
      body: ReturnStatement[50,210]
        argument: ObjectExpression[57,209]
          properties[0]: Property[61,131] kind="init"
            key: Identifier[61,68] name="valueOf"
            value: FunctionExpression[70,131]
              body: BlockStatement[82,131]
                body[0]: ExpressionStatement[84,114]
                  expression: CallExpression[84,113]
                    callee: MemberExpression[84,95]
                      object: Identifier[84,90] name="events"
                      property: Identifier[91,95] name="push"
                    arguments: BinaryExpression[96,112] operator="+"
                      left: Identifier[96,101] name="label"
                      right: Literal[104,112] value=":value" raw="\":value\""
                body[1]: ReturnStatement[115,129]
                  argument: Identifier[122,128] name="number"
          properties[1]: Property[135,206] kind="init"
            key: Identifier[135,143] name="toString"
            value: FunctionExpression[145,206]
              body: BlockStatement[157,206]
                body[0]: ExpressionStatement[159,190]
                  expression: CallExpression[159,189]
                    callee: MemberExpression[159,170]
                      object: Identifier[159,165] name="events"
                      property: Identifier[166,170] name="push"
                    arguments: BinaryExpression[171,188] operator="+"
                      left: Identifier[171,176] name="label"
                      right: Literal[179,188] value=":string" raw="\":string\""
                body[1]: ReturnStatement[191,204]
                  argument: Identifier[198,203] name="label"
  body[2]: VariableDeclaration[213,243] kind="var"
    declarations: VariableDeclarator[217,242]
      id: Identifier[217,222] name="first"
      init: CallExpression[225,242]
        callee: Identifier[225,230] name="value"
        arguments[0]: Literal[231,238] value="first" raw="\"first\""
        arguments[1]: Literal[240,241] value=2 raw="2"
  body[3]: VariableDeclaration[244,276] kind="var"
    declarations: VariableDeclarator[248,275]
      id: Identifier[248,254] name="second"
      init: CallExpression[257,275]
        callee: Identifier[257,262] name="value"
        arguments[0]: Literal[263,271] value="second" raw="\"second\""
        arguments[1]: Literal[273,274] value=3 raw="3"
  body[4]: ExpressionStatement[277,333]
    expression: CallExpression[277,332]
      callee: MemberExpression[277,288]
        object: Identifier[277,284] name="console"
        property: Identifier[285,288] name="log"
      arguments[0]: BinaryExpression[289,303] operator="+"
        left: Identifier[289,294] name="first"
        right: Identifier[297,303] name="second"
      arguments[1]: BinaryExpression[305,319] operator="<"
        left: Identifier[305,310] name="first"
        right: Identifier[313,319] name="second"
      arguments[2]: BinaryExpression[321,331] operator="=="
        left: Identifier[321,326] name="first"
        right: Literal[330,331] value=2 raw="2"
  body[5]: VariableDeclaration[334,350] kind="var"
    declarations: VariableDeclarator[338,349]
      id: Identifier[338,344] name="object"
      init: ObjectExpression[347,349]
  body[6]: ExpressionStatement[351,374]
    expression: AssignmentExpression[351,373] operator="="
      left: MemberExpression[351,364] computed
        object: Identifier[351,357] name="object"
        property: Identifier[358,363] name="first"
      right: Identifier[367,373] name="second"
  body[7]: ExpressionStatement[375,443]
    expression: CallExpression[375,442]
      callee: MemberExpression[375,386]
        object: Identifier[375,382] name="console"
        property: Identifier[383,386] name="log"
      arguments[0]: BinaryExpression[387,410] operator="==="
        left: MemberExpression[387,399]
          object: Identifier[387,393] name="object"
          property: Identifier[394,399] name="first"
        right: Identifier[404,410] name="second"
      arguments[1]: CallExpression[412,425]
        callee: Identifier[412,418] name="String"
        arguments: Identifier[419,424] name="first"
      arguments[2]: CallExpression[427,441]
        callee: Identifier[427,433] name="Number"
        arguments: Identifier[434,440] name="second"
  body[8]: VariableDeclaration[444,590] kind="var"
    declarations: VariableDeclarator[448,589]
      id: Identifier[448,454] name="broken"
      init: ObjectExpression[457,589]
        properties[0]: Property[460,521] kind="init"
          key: Identifier[460,467] name="valueOf"
          value: FunctionExpression[469,521]
            body: BlockStatement[481,521]
              body[0]: ExpressionStatement[483,508]
                expression: CallExpression[483,507]
                  callee: MemberExpression[483,494]
                    object: Identifier[483,489] name="events"
                    property: Identifier[490,494] name="push"
                  arguments: Literal[495,506] value="bad:value" raw="\"bad:value\""
              body[1]: ReturnStatement[509,519]
                argument: ObjectExpression[516,518]
        properties[1]: Property[524,587] kind="init"
          key: Identifier[524,532] name="toString"
          value: FunctionExpression[534,587]
            body: BlockStatement[546,587]
              body[0]: ExpressionStatement[548,574]
                expression: CallExpression[548,573]
                  callee: MemberExpression[548,559]
                    object: Identifier[548,554] name="events"
                    property: Identifier[555,559] name="push"
                  arguments: Literal[560,572] value="bad:string" raw="\"bad:string\""
              body[1]: ReturnStatement[575,585]
                argument: ObjectExpression[582,584]
  body[9]: TryStatement[591,663]
    block: BlockStatement[595,620]
      body: ExpressionStatement[597,618]
        expression: CallExpression[597,617]
          callee: MemberExpression[597,608]
            object: Identifier[597,604] name="console"
            property: Identifier[605,608] name="log"
          arguments: UnaryExpression[609,616] prefix operator="+"
            argument: Identifier[610,616] name="broken"
    handler: CatchClause[621,663]
      param: Identifier[628,633] name="error"
      body: BlockStatement[635,663]
        body: ExpressionStatement[637,661]
          expression: CallExpression[637,660]
            callee: MemberExpression[637,648]
              object: Identifier[637,644] name="console"
              property: Identifier[645,648] name="log"
            arguments: MemberExpression[649,659]
              object: Identifier[649,654] name="error"
              property: Identifier[655,659] name="name"
  body[10]: ExpressionStatement[664,694]
    expression: CallExpression[664,693]
      callee: MemberExpression[664,675]
        object: Identifier[664,671] name="console"
        property: Identifier[672,675] name="log"
      arguments: CallExpression[676,692]
        callee: MemberExpression[676,687]
          object: Identifier[676,682] name="events"
          property: Identifier[683,687] name="join"
        arguments: Literal[688,691] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
var events = [];
function value(label, number) {
  return {
    valueOf: function() {
      events.push(label + ":value");
      return number;
    },
    toString: function() {
      events.push(label + ":string");
      return label;
    }
  };
}
var first = value("first", 2);
var second = value("second", 3);
console.log(first + second, first < second, first == 2);
var object = {};
object[first] = second;
console.log(object.first === second, String(first), Number(second));
var broken =
  {
    valueOf: function() {
      events.push("bad:value");
      return {};
    },
    toString: function() {
      events.push("bad:string");
      return {};
    }
  };
try {
  console.log(+broken);
} catch (error) {
  console.log(error.name);
}
console.log(events.join("|"));
```

## prints {"mode":"minify"}: code

```
var events=[];function value(label,number){return{valueOf:function(){events.push(label+":value");return number},toString:function(){events.push(label+":string");return label}}}var first=value("first",2);var second=value("second",3);console.log(first+second,first<second,first==2);var object={};object[first]=second;console.log(object.first===second,String(first),Number(second));var broken={valueOf:function(){events.push("bad:value");return{}},toString:function(){events.push("bad:string");return{}}};try{console.log(+broken)}catch(error){console.log(error.name)}console.log(events.join("|"));
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
var events=[];function value(label,number){return{valueOf:function(){events.push(label+":value");return number},toString:function(){events.push(label+":string");return label}}}var first=value("first",2);var second=value("second",3);console.log(first+second,first<second,first==2);var object={};object[first]=second;console.log(object.first===second,String(first),Number(second));var broken={valueOf:function(){events.push("bad:value");return{}},toString:function(){events.push("bad:string");return{}}};try{console.log(+broken)}catch(error){console.log(error.name)}console.log(events.join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
var events=[];function value(label,number){return{valueOf:function(){return events.push(label+":value"),number},toString:function(){return events.push(label+":string"),label}}}var first=value("first",2),second=value("second",3);console.log(first+second,first<second,first==2);var object={};object[first]=second,console.log(object.first===second,String(first),Number(second));var broken={valueOf:function(){events.push("bad:value");return{}},toString:function(){events.push("bad:string");return{}}};try{console.log(+broken)}catch(error){console.log(error.name)}console.log(events.join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
var e=[];function n(n,r){return{valueOf:function(){return e.push(n+":value"),r},toString:function(){return e.push(n+":string"),n}}}var r=n("first",2),o=n("second",3);console.log(r+o,r<o,r==2);var t={};t[r]=o,console.log(t.first===o,String(r),Number(o));var s={valueOf:function(){e.push("bad:value");return{}},toString:function(){e.push("bad:string");return{}}};try{console.log(+s)}catch(e){console.log(e.name)}console.log(e.join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
var events=[];function value(label,number){return{valueOf:function(){return events.push(label+":value"),number},toString:function(){return events.push(label+":string"),label}}}var first=value("first",2),second=value("second",3);console.log(first+second,first<second,first==2);var object={};object[first]=second,console.log(object.first===second,String(first),Number(second));var broken={valueOf:function(){events.push("bad:value");return{}},toString:function(){events.push("bad:string");return{}}};try{console.log(+broken)}catch(error){console.log(error.name)}console.log(events.join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
var events=[]
function value(e,n){return{valueOf:function(){events.push(e+":value")
return n},toString:function(){events.push(e+":string")
return e}}}var first=value("first",2),second=value("second",3)
console.log(first+second,first<second,first==2)
var object={}
object[first]=second
console.log(object.first===second,String(first),Number(second))
var broken={valueOf:function(){events.push("bad:value")
return{}},toString:function(){events.push("bad:string")
return{}}}
try{console.log(+broken)}catch(e){console.log(e.name)}console.log(events.join("|"))

```

## prints {"mode":"copy"}: code

```
var events = [];
function value(label, number) {
	return {
		valueOf: function () { events.push(label + ":value"); return number; },
		toString: function () { events.push(label + ":string"); return label; }
	};
}
var first = value("first", 2);
var second = value("second", 3);
console.log(first + second, first < second, first == 2);
var object = {};
object[first] = second;
console.log(object.first === second, String(first), Number(second));
var broken = {
	valueOf: function () { events.push("bad:value"); return {}; },
	toString: function () { events.push("bad:string"); return {}; }
};
try { console.log(+broken); } catch (error) { console.log(error.name); }
console.log(events.join("|"));

```
