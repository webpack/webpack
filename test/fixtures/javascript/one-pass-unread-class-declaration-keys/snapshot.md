## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,26] ([26,27] name[27,31] )[31,32] {[33,34] name[36,39] .[39,40] name[40,44] ([44,45] name[45,49] )[49,50] ;[50,51] return[53,59] name[60,64] ;[64,65] }[66,67] try[68,71] {[72,73] class[75,80] name[81,87] {[88,89] [[92,93] name[93,96] ([96,97] string[97,105|98,104]="method" )[105,106] ][106,107] ([107,108] )[108,109] {[110,111] return[115,121] null[122,126] ;[126,127] }[130,131] name[134,137] [[138,139] name[139,146] ([146,147] )[147,148] ][148,149] ([149,150] )[150,151] {[152,153] return[157,163] null[164,168] ;[168,169] }[172,173] }[175,176] }[177,178] catch[179,184] ([185,186] name[186,187] )[187,188] {[189,190] name[192,195] .[195,196] name[196,200] ([200,201] name[201,202] .[202,203] name[203,207] )[207,208] ;[208,209] }[210,211] {[212,213] class[215,220] name[221,225] {[226,227] [[230,231] name[231,234] ([234,235] string[235,238|236,237]="a" )[238,239] ][239,240] ([240,241] )[241,242] {[243,244] }[244,245] name[248,254] [[255,256] name[256,259] ([259,260] string[260,263|261,262]="b" )[263,264] ][264,265] ([265,266] )[266,267] {[268,269] }[269,270] }[272,273] }[274,275] try[276,279] {[280,281] class[283,288] name[289,294] {[295,296] [[299,300] name[300,304] ([304,305] )[305,306] ][306,307] ([307,308] )[308,309] {[310,311] }[311,312] }[314,315] function[317,325] name[326,330] ([330,331] )[331,332] {[333,334] return[337,343] typeof[344,350] name[351,356] ;[356,357] }[359,360] }[361,362] catch[363,368] ([369,370] name[370,371] )[371,372] {[373,374] name[376,379] .[379,380] name[380,384] ([384,385] string[385,396|386,395]="dead zone" )[396,397] ;[397,398] }[399,400] var[401,404] name[405,412] =[413,414] num[415,416] ;[416,417] class[418,423] name[424,431] {[432,433] [[435,436] name[436,443] ++/--[443,445] ][445,446] ([446,447] )[447,448] {[449,450] }[450,451] [[453,454] name[454,457] ([457,458] {[458,459] name[460,468] :[468,469] function[470,478] ([479,480] )[480,481] {[482,483] return[484,490] string[491,494|492,493]="c" ;[494,495] }[496,497] }[498,499] )[499,500] ][500,501] ([501,502] )[502,503] {[504,505] }[505,506] }[507,508] name[509,516] .[516,517] name[517,520] ([520,521] name[521,524] .[524,525] name[525,529] ([529,530] )[530,531] ,[531,532] name[533,540] )[540,541] ;[541,542] end=543
```

## parses: tree

```
Program[0,543] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,67]
    id: Identifier[23,26] name="key"
    params: Identifier[27,31] name="name"
    body: BlockStatement[33,67]
      body[0]: ExpressionStatement[36,51]
        expression: CallExpression[36,50]
          callee: MemberExpression[36,44]
            object: Identifier[36,39] name="log"
            property: Identifier[40,44] name="push"
          arguments: Identifier[45,49] name="name"
      body[1]: ReturnStatement[53,65]
        argument: Identifier[60,64] name="name"
  body[2]: TryStatement[68,211]
    block: BlockStatement[72,178]
      body: ClassDeclaration[75,176]
        id: Identifier[81,87] name="Thrown"
        body: ClassBody[88,176]
          body[0]: MethodDefinition[92,131] computed kind="method"
            key: CallExpression[93,106]
              callee: Identifier[93,96] name="key"
              arguments: Literal[97,105] value="method" raw="\"method\""
            value: FunctionExpression[107,131]
              body: BlockStatement[110,131]
                body: ReturnStatement[115,127]
                  argument: Literal[122,126] raw="null"
          body[1]: MethodDefinition[134,173] computed kind="get"
            key: CallExpression[139,148]
              callee: Identifier[139,146] name="missing"
            value: FunctionExpression[149,173]
              body: BlockStatement[152,173]
                body: ReturnStatement[157,169]
                  argument: Literal[164,168] raw="null"
    handler: CatchClause[179,211]
      param: Identifier[186,187] name="e"
      body: BlockStatement[189,211]
        body: ExpressionStatement[192,209]
          expression: CallExpression[192,208]
            callee: MemberExpression[192,200]
              object: Identifier[192,195] name="log"
              property: Identifier[196,200] name="push"
            arguments: MemberExpression[201,207]
              object: Identifier[201,202] name="e"
              property: Identifier[203,207] name="name"
  body[3]: BlockStatement[212,275]
    body: ClassDeclaration[215,273]
      id: Identifier[221,225] name="Kept"
      body: ClassBody[226,273]
        body[0]: MethodDefinition[230,245] computed kind="method"
          key: CallExpression[231,239]
            callee: Identifier[231,234] name="key"
            arguments: Literal[235,238] value="a" raw="\"a\""
          value: FunctionExpression[240,245]
            body: BlockStatement[243,245]
        body[1]: MethodDefinition[248,270] computed static kind="method"
          key: CallExpression[256,264]
            callee: Identifier[256,259] name="key"
            arguments: Literal[260,263] value="b" raw="\"b\""
          value: FunctionExpression[265,270]
            body: BlockStatement[268,270]
  body[4]: TryStatement[276,400]
    block: BlockStatement[280,362]
      body[0]: ClassDeclaration[283,315]
        id: Identifier[289,294] name="Later"
        body: ClassBody[295,315]
          body: MethodDefinition[299,312] computed kind="method"
            key: CallExpression[300,306]
              callee: Identifier[300,304] name="read"
            value: FunctionExpression[307,312]
              body: BlockStatement[310,312]
      body[1]: FunctionDeclaration[317,360]
        id: Identifier[326,330] name="read"
        body: BlockStatement[333,360]
          body: ReturnStatement[337,357]
            argument: UnaryExpression[344,356] prefix operator="typeof"
              argument: Identifier[351,356] name="Later"
    handler: CatchClause[363,400]
      param: Identifier[370,371] name="e"
      body: BlockStatement[373,400]
        body: ExpressionStatement[376,398]
          expression: CallExpression[376,397]
            callee: MemberExpression[376,384]
              object: Identifier[376,379] name="log"
              property: Identifier[380,384] name="push"
            arguments: Literal[385,396] value="dead zone" raw="\"dead zone\""
  body[5]: VariableDeclaration[401,417] kind="var"
    declarations: VariableDeclarator[405,416]
      id: Identifier[405,412] name="counter"
      init: Literal[415,416] value=0 raw="0"
  body[6]: ClassDeclaration[418,508]
    id: Identifier[424,431] name="Counted"
    body: ClassBody[432,508]
      body[0]: MethodDefinition[435,451] computed kind="method"
        key: UpdateExpression[436,445] operator="++"
          argument: Identifier[436,443] name="counter"
        value: FunctionExpression[446,451]
          body: BlockStatement[449,451]
      body[1]: MethodDefinition[453,506] computed kind="method"
        key: CallExpression[454,500]
          callee: Identifier[454,457] name="key"
          arguments: ObjectExpression[458,499]
            properties: Property[460,497] kind="init"
              key: Identifier[460,468] name="toString"
              value: FunctionExpression[470,497]
                body: BlockStatement[482,497]
                  body: ReturnStatement[484,495]
                    argument: Literal[491,494] value="c" raw="\"c\""
        value: FunctionExpression[501,506]
          body: BlockStatement[504,506]
  body[7]: ExpressionStatement[509,542]
    expression: CallExpression[509,541]
      callee: MemberExpression[509,520]
        object: Identifier[509,516] name="console"
        property: Identifier[517,520] name="log"
      arguments[0]: CallExpression[521,531]
        callee: MemberExpression[521,529]
          object: Identifier[521,524] name="log"
          property: Identifier[525,529] name="join"
      arguments[1]: Identifier[533,540] name="counter"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function key(name) {
  log.push(name);
  return name;
}
try {
  class Thrown {
    [key("method")]() {
      return null;
    }
    get [missing()]() {
      return null;
    }
  }
} catch (e) {
  log.push(e.name);
}
{
  class Kept {
    [key("a")]() {}
    static [key("b")]() {}
  }
}
try {
  class Later {
    [read()]() {}
  }
  function read() {
    return typeof Later;
  }
} catch (e) {
  log.push("dead zone");
}
var counter = 0;
class Counted {
  [counter++]() {}
  [
    key(
      {
        toString: function() {
          return "c";
        }
      }
    )
  ]() {}
}
console.log(log.join(), counter);
```

## prints {"mode":"minify"}: code

```
var log=[];function key(name){log.push(name);return name}try{class Thrown{[key("method")](){return null}get[missing()](){return null}}}catch(e){log.push(e.name)}{class Kept{[key("a")](){}static[key("b")](){}}}try{class Later{[read()](){}}function read(){return typeof Later}}catch(e){log.push("dead zone")}var counter=0;class Counted{[counter++](){}[key({toString:function(){return"c"}})](){}}console.log(log.join(),counter);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];function key(name){return log.push(name),name}try{class Thrown{[key("method")](){return null}get[missing()](){return null}}}catch(e){log.push(e.name)}{class Kept{[key("a")](){}static[key("b")](){}}}try{class Later{[read()](){}}function read(){return typeof Later}}catch(e){log.push("dead zone")}var counter=0;class Counted{[counter++](){}[key({toString:function(){return"c"}})](){}}console.log(log.join(),counter);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function key(name){return log.push(name),name}try{class Thrown{[key("method")](){return null}get[missing()](){return null}}}catch(e){log.push(e.name)}{class Kept{[key("a")](){}static[key("b")](){}}}try{class Later{[read()](){}}function read(){return typeof Later}}catch(e){log.push("dead zone")}var counter=0;class Counted{[counter++](){}[key({toString:function(){return"c"}})](){}}console.log(log.join(),counter);
```

## prints {"mode":"copy"}: code

```
var log = [];
function key(name) {
	log.push(name);
	return name;
}
try {
	class Thrown {
		[key("method")]() {
			return null;
		}
		get [missing()]() {
			return null;
		}
	}
} catch (e) {
	log.push(e.name);
}
{
	class Kept {
		[key("a")]() {}
		static [key("b")]() {}
	}
}
try {
	class Later {
		[read()]() {}
	}
	function read() {
		return typeof Later;
	}
} catch (e) {
	log.push("dead zone");
}
var counter = 0;
class Counted {
	[counter++]() {}
	[key({ toString: function () { return "c"; } })]() {}
}
console.log(log.join(), counter);

```
